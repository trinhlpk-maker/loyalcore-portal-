"use server";

import { revalidatePath } from "next/cache";
import { Prisma, type ClientStatus, type PrismaClient } from "@prisma/client";
import { db } from "@/lib/db";
import { requirePlatformAdmin } from "@/lib/session";
import { onboardClientSchema, type OnboardClientInput } from "@/lib/client-validation";

export type ClientActionResult<T = undefined> =
  | { ok: true; data?: T }
  | { ok: false; error: string; fields?: Record<string, string> };

type Tx = Prisma.TransactionClient | PrismaClient;

/** Số client đang chiếm hạn mức của tenant (mọi trạng thái trừ Ngừng hoạt động). */
async function recountClients(tx: Tx, tenantId: string) {
  const n = await tx.client.count({ where: { tenantId, status: { not: "INACTIVE" } } });
  await tx.tenant.update({ where: { id: tenantId }, data: { clientsUsed: n } });
}

function revalidateClient(code: string, tenantCode: string) {
  revalidatePath("/clients");
  revalidatePath(`/clients/${code}`);
  revalidatePath(`/tenants/${tenantCode}`);
  revalidatePath("/tenants");
  revalidatePath("/control-tower");
}

export async function isClientCodeTaken(code: string, draftCode?: string): Promise<boolean> {
  await requirePlatformAdmin();
  const c = code.trim().toUpperCase();
  if (!c || c === draftCode) return false;
  return !!(await db.client.findUnique({ where: { code: c }, select: { id: true } }));
}

/** Onboard client: lưu đầy đủ hồ sơ và gửi duyệt (PENDING_APPROVAL). */
export async function onboardClient(input: OnboardClientInput): Promise<ClientActionResult<{ code: string }>> {
  const actor = await requirePlatformAdmin();
  const parsed = onboardClientSchema.safeParse(input);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const i of parsed.error.issues) fields[String(i.path[0])] ??= i.message;
    return { ok: false, error: "validation", fields };
  }
  const f = parsed.data;
  const fail = (fields: Record<string, string>) => ({ ok: false as const, error: "validation", fields });

  const tenant = await db.tenant.findUnique({
    where: { code: f.tenantCode },
    include: { entitlements: { where: { enabled: true }, select: { feature: true } } },
  });
  if (!tenant) return fail({ tenantCode: "tenant" });
  if (tenant.status !== "ACTIVE" && tenant.status !== "TRIAL") return fail({ tenantCode: "tenantInactive" });

  const draft = f.draftCode ? await db.client.findUnique({ where: { code: f.draftCode } }) : null;
  if (f.draftCode && (!draft || draft.tenantId !== tenant.id || draft.status !== "DRAFT")) return fail({ tenantCode: "draftInvalid" });

  // Hạn mức số client theo gói của tenant
  const used = await db.client.count({ where: { tenantId: tenant.id, status: { not: "INACTIVE" }, ...(draft ? { id: { not: draft.id } } : {}) } });
  if (used >= tenant.clientsCap) return fail({ tenantCode: "clientCap" });

  // Chỉ cấp năng lực tenant đang có
  const entitled = new Set(tenant.entitlements.map((e) => e.feature));
  if (f.capabilities.some((c) => !entitled.has(c))) return fail({ capabilities: "notEntitled" });

  if (f.code !== draft?.code && (await db.client.findUnique({ where: { code: f.code }, select: { id: true } })))
    return fail({ code: "codeTaken" });

  if (f.adminMode === "INVITE") {
    // Bỏ qua lời mời cũ của chính bản nháp này (trường hợp bị từ chối rồi gửi lại)
    const taken = await db.user.findFirst({
      where: { email: { in: f.admins.map((a) => a.email) }, ...(draft ? { NOT: { clientId: draft.id, role: "CLIENT_ADMIN", status: "INVITED" } } : {}) },
      select: { email: true },
    });
    if (taken) return fail({ admins: "adminEmailTaken" });
  }
  let existing: { id: string } | null = null;
  if (f.adminMode === "EXISTING") {
    existing = await db.user.findFirst({ where: { id: f.existingUserId || "", tenantId: tenant.id, role: "TENANT_ADMIN" }, select: { id: true } });
    if (!existing) return fail({ existingUserId: "existingUser" });
  }

  const now = new Date();
  const d = (s?: string) => (s ? new Date(s + "T00:00:00+07:00") : null);
  const data = {
    code: f.code,
    name: f.name,
    status: "PENDING_APPROVAL" as const,
    statusReason: null,
    industry: f.industry,
    markets: f.markets,
    locales: f.locales,
    defaultLocale: f.locales[0],
    currency: f.currency,
    timezone: f.timezone,
    businessRoles: f.businessRoles,
    productTiers: f.industry === "BANKING" ? f.productTiers : Prisma.DbNull,
    operatingModel: f.operatingModel,
    permissions: f.permissions,
    campaignApproval: f.campaignApproval,
    capabilities: f.capabilities,
    billingMode: f.billingMode,
    billingCycle: f.billingCycle,
    creditLimit: f.billingMode === "POSTPAID" && f.creditLimit ? BigInt(f.creditLimit) : null,
    financeEffectiveAt: d(f.financeFrom || undefined),
    walletName: f.walletName || `${f.name} wallet`,
    spendPolicy: f.spendPolicy,
    requireAllocation: f.requireAllocation,
    reservation: f.reservation,
    overspend: f.overspend,
    submittedByEmail: actor.email,
    submittedAt: now,
  };

  try {
    const client = await db.$transaction(async (tx) => {
      let c;
      if (draft) {
        // Gửi lại bản nháp: thay toàn bộ hồ sơ con bằng dữ liệu mới
        await tx.contract.deleteMany({ where: { clientId: draft.id } });
        await tx.legalEntity.deleteMany({ where: { clientId: draft.id } });
        await tx.clientContact.deleteMany({ where: { clientId: draft.id } });
        await tx.user.deleteMany({ where: { clientId: draft.id, role: "CLIENT_ADMIN", status: "INVITED" } });
        await tx.user.updateMany({ where: { clientId: draft.id }, data: { clientId: null } });
        c = await tx.client.update({ where: { id: draft.id }, data });
      } else {
        c = await tx.client.create({ data: { ...data, tenantId: tenant.id, createdByEmail: actor.email } });
      }
      const le = await tx.legalEntity.create({
        data: { clientId: c.id, name: f.leName, taxId: f.taxId, regAddress: f.regAddress, billingAddress: f.billingAddress || null, country: f.markets[0] },
      });
      await tx.contract.create({
        data: {
          clientId: c.id, legalEntityId: le.id, number: f.contractNumber, type: f.contractType,
          effectiveFrom: d(f.contractFrom)!, expiresAt: d(f.contractTo || undefined), documentName: f.contractDoc || null,
        },
      });
      await tx.clientContact.create({
        data: { clientId: c.id, type: "PRIMARY", name: f.contactName, email: f.contactEmail, phone: f.contactPhone || null },
      });
      if (f.adminMode === "INVITE") {
        await tx.user.createMany({
          data: f.admins.map((a) => ({ email: a.email, name: a.name, role: "CLIENT_ADMIN" as const, status: "INVITED" as const, tenantId: tenant.id, clientId: c.id, invitedAt: now })),
        });
      } else {
        await tx.user.update({ where: { id: existing!.id }, data: { clientId: c.id } });
      }
      await tx.auditLog.create({
        data: {
          actorEmail: actor.email ?? "unknown", action: "client.submit", entityType: "Client", entityId: c.id,
          tenantId: tenant.id, clientId: c.id,
          data: { code: f.code, industry: f.industry, capabilities: f.capabilities, billingMode: f.billingMode, admins: f.adminMode === "INVITE" ? f.admins.map((a) => a.email) : "existing", fromDraft: !!draft },
        },
      });
      await recountClients(tx, tenant.id);
      return c;
    });
    revalidateClient(client.code, tenant.code);
    return { ok: true, data: { code: client.code } };
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") return fail({ code: "codeTaken" });
    throw e;
  }
}

/**
 * Chuyển trạng thái client. Duyệt áp dụng maker-checker: người gửi duyệt không được tự duyệt.
 * to: APPROVE | REJECT | SUSPEND | REACTIVATE | DEACTIVATE
 */
export async function changeClientStatus(clientId: string, to: string, reason?: string): Promise<ClientActionResult> {
  const actor = await requirePlatformAdmin();
  const c = await db.client.findUnique({ where: { id: clientId }, include: { tenant: { select: { code: true, status: true } } } });
  if (!c) return { ok: false, error: "notFound" };
  const why = (reason ?? "").trim().slice(0, 500);

  const rules: Record<string, { from: ClientStatus[]; next: ClientStatus; needReason?: boolean; action: string }> = {
    APPROVE: { from: ["PENDING_APPROVAL"], next: "ACTIVE", action: "client.approve" },
    REJECT: { from: ["PENDING_APPROVAL"], next: "DRAFT", needReason: true, action: "client.reject" },
    SUSPEND: { from: ["ACTIVE"], next: "SUSPENDED", needReason: true, action: "client.suspend" },
    REACTIVATE: { from: ["SUSPENDED"], next: "ACTIVE", action: "client.reactivate" },
    DEACTIVATE: { from: ["DRAFT", "ACTIVE", "SUSPENDED"], next: "INACTIVE", needReason: true, action: "client.deactivate" },
  };
  const r = rules[to];
  if (!r || !r.from.includes(c.status)) return { ok: false, error: "transition" };
  if (r.needReason && why.length < 5) return { ok: false, error: "reason" };
  if (to === "APPROVE" && c.submittedByEmail && c.submittedByEmail === actor.email) return { ok: false, error: "makerChecker" };
  if ((to === "APPROVE" || to === "REACTIVATE") && c.tenant.status === "SUSPENDED") return { ok: false, error: "tenantSuspended" };

  await db.$transaction(async (tx) => {
    await tx.client.update({
      where: { id: c.id },
      data: {
        status: r.next,
        statusReason: r.needReason ? why : null,
        ...(to === "APPROVE" ? { approvedByEmail: actor.email, approvedAt: new Date() } : {}),
      },
    });
    await tx.auditLog.create({
      data: {
        actorEmail: actor.email ?? "unknown", action: r.action, entityType: "Client", entityId: c.id,
        tenantId: c.tenantId, clientId: c.id, data: { from: c.status, to: r.next, reason: why || null },
      },
    });
    if (to === "DEACTIVATE") await recountClients(tx, c.tenantId);
  });
  revalidateClient(c.code, c.tenant.code);
  return { ok: true };
}
