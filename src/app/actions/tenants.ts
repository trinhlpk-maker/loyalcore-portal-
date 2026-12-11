"use server";

import { revalidatePath } from "next/cache";
import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { requirePlatformAdmin } from "@/lib/session";
import { createTenantSchema, type CreateTenantInput } from "@/lib/validation";
import { DELEGATE_DAYS_DEFAULT, FEATURES, PLANS } from "@/lib/catalog";

export type ActionResult<T = undefined> =
  | { ok: true; data?: T }
  | { ok: false; error: string; fields?: Record<string, string> };

export async function isTenantCodeTaken(code: string): Promise<boolean> {
  await requirePlatformAdmin();
  const c = code.trim().toUpperCase();
  if (!c) return false;
  return !!(await db.tenant.findUnique({ where: { code: c }, select: { id: true } }));
}

/** Tạo → Đăng ký gói → Cấp quyền → Cấu hình → Kích hoạt (bắt đầu ở trạng thái Dùng thử). */
export async function createTenant(input: CreateTenantInput): Promise<ActionResult<{ code: string }>> {
  const actor = await requirePlatformAdmin();

  const parsed = createTenantSchema.safeParse(input);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) fields[String(issue.path[0])] = issue.message;
    return { ok: false, error: "validation", fields };
  }
  const f = parsed.data;
  const plan = PLANS.find((p) => p.code === f.plan)!;

  const allAdmins = [{ name: f.adminName, email: f.adminEmail }, ...f.extraAdmins];
  const taken = await db.user.findMany({ where: { email: { in: allAdmins.map((a) => a.email) } }, select: { email: true } });
  if (taken.length) {
    return {
      ok: false,
      error: "validation",
      fields: taken.some((t) => t.email === f.adminEmail) ? { adminEmail: "adminEmailTaken" } : { extraAdmins: "adminEmailTaken" },
    };
  }

  let delegate: { id: string } | null = null;
  if (f.administrationMode === "URBOX_MANAGED") {
    delegate = await db.user.findFirst({ where: { id: f.delegateOperatorId || "", role: "PLATFORM_ADMIN", status: "ACTIVE" }, select: { id: true } });
    if (!delegate) return { ok: false, error: "validation", fields: { delegateOperatorId: "delegateOperator" } };
  }

  // Loại đăng ký quyết định trạng thái ban đầu: Dùng thử → TRIAL/TRIALING; Trả phí, Nội bộ → ACTIVE
  const isTrial = f.subscriptionType === "TRIAL";
  const effectiveAt = new Date(f.effectiveAt + "T00:00:00+07:00");
  const expiresAt = f.expiresAt ? new Date(f.expiresAt + "T23:59:59+07:00") : null;
  const enabled = new Set(f.features);
  const now = new Date();
  const autoClient = f.defaultClientPolicy === "AUTO_CREATE_DEFAULT_CLIENT";

  try {
    const tenant = await db.$transaction(async (tx) => {
      const t = await tx.tenant.create({
        data: {
          code: f.code,
          name: f.name,
          brand: f.brand || null,
          planCode: plan.code,
          status: isTrial ? "TRIAL" : "ACTIVE",
          subscriptionStatus: isTrial ? "TRIALING" : "ACTIVE",
          region: f.region,
          currency: f.currency,
          mfaRequired: f.mfaRequired,
          seatsCap: f.seats,
          seatsUsed: allAdmins.length,
          clientsCap: plan.code === "ESSENTIAL" ? 1 : plan.code === "PROFESSIONAL" ? 3 : 20,

          ownerOrganization: f.ownerOrganization,
          organizationType: f.organizationType,
          dataRegion: f.dataRegion,
          timezone: f.timezone,
          defaultLocale: f.defaultLocale,
          contactEmail: f.contactEmail,
          contactPhone: f.contactPhone || null,
          workspaceDisplayName: f.workspaceDisplayName || null,

          structureMode: f.structureMode,
          administrationMode: f.administrationMode,
          defaultClientPolicy: f.defaultClientPolicy,
          defaultClientName: autoClient ? (f.defaultClientName || f.ownerOrganization) : null,

          subscriptionType: f.subscriptionType,
          renewalPolicy: f.renewalPolicy,
          billingCycle: f.subscriptionType === "PAID" ? (f.billingCycle ?? "MONTHLY") : null,
          subscriptionReference: f.subscriptionReference || null,
          commercialNotes: f.commercialNotes || null,
          termStart: effectiveAt,
          termEnd: isTrial ? null : expiresAt,
          trialEndsAt: isTrial ? expiresAt : null,

          delegateOperatorId: delegate?.id ?? null,
          delegateScope: delegate ? (f.delegateScope ?? "ADMINISTER") : null,
          delegateUntil: delegate ? new Date(now.getTime() + (f.delegateDays ?? DELEGATE_DAYS_DEFAULT) * 86_400_000) : null,

          activatedAt: now,
          entitlements: {
            create: FEATURES.map((d) => ({
              feature: d.feature,
              enabled: enabled.has(d.feature),
              limit: d.defaultLimit != null && enabled.has(d.feature)
                ? BigInt(f.limits?.[d.feature] ?? d.defaultLimit)
                : null,
            })),
          },
          users: {
            create: allAdmins.map((a) => ({
              email: a.email,
              name: a.name,
              role: "TENANT_ADMIN" as const,
              status: "INVITED" as const,
              invitedAt: f.sendInvitation ? now : null,
            })),
          },
        },
      });
      const actorEmail = actor.email ?? "unknown";
      const log = (action: string, data: Prisma.InputJsonValue) =>
        tx.auditLog.create({ data: { actorEmail, action, entityType: "Tenant", entityId: t.id, tenantId: t.id, data } });
      await log("tenant.create", {
        code: f.code, plan: plan.code, seats: f.seats, features: f.features, dataRegion: f.dataRegion,
        structure: f.structureMode, administration: f.administrationMode,
      });
      await log("subscription.create", {
        type: f.subscriptionType, effectiveAt: f.effectiveAt, expiresAt: f.expiresAt || null,
        renewal: f.renewalPolicy, reference: f.subscriptionReference || null,
      });
      await log("tenant_admin.invite", { admins: allAdmins.map((a) => a.email), sendInvitation: f.sendInvitation });
      if (delegate) await log("delegation.grant", { operatorId: delegate.id, scope: f.delegateScope ?? "ADMINISTER", days: f.delegateDays ?? DELEGATE_DAYS_DEFAULT });
      if (autoClient) {
        // Default Client tạo ở trạng thái Nháp — hoàn thiện qua "Tiếp tục onboard" ở Client Management
        const dc = await tx.client.create({
          data: {
            code: "CLIENT_" + f.code.replace(/^TENANT_/, ""),
            name: f.defaultClientName || f.ownerOrganization,
            tenantId: t.id,
            status: "DRAFT",
            currency: f.currency,
            timezone: f.timezone,
            defaultLocale: f.defaultLocale,
            locales: [f.defaultLocale === "vi-VN" ? "vi-VN" : "en-US"],
            createdByEmail: actorEmail,
          },
        });
        await tx.tenant.update({ where: { id: t.id }, data: { clientsUsed: 1 } });
        await log("default_client.create", { code: dc.code, name: dc.name });
      }
      return t;
    });
    // TODO(phase 2): gửi email mời thật (sendInvitation).
    revalidatePath("/tenants");
    revalidatePath("/control-tower");
    return { ok: true, data: { code: tenant.code } };
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
      return { ok: false, error: "validation", fields: { code: "codeTaken" } };
    }
    throw e;
  }
}

export async function setTenantStatus(formData: FormData): Promise<void> {
  const actor = await requirePlatformAdmin();
  const id = String(formData.get("id") || "");
  const to = String(formData.get("to") || "");
  const reason = String(formData.get("reason") || "").slice(0, 500) || null;

  const t = await db.tenant.findUnique({ where: { id } });
  if (!t) return;

  // Chỉ cho phép các chuyển trạng thái hợp lệ
  const allowed: Record<string, string[]> = {
    TRIAL: ["ACTIVE", "SUSPENDED"],
    ACTIVE: ["SUSPENDED"],
    SUSPENDED: ["ACTIVE"],
    TERMINATED: [],
  };
  if (!allowed[t.status]?.includes(to)) return;

  await db.$transaction([
    db.tenant.update({
      where: { id },
      data: {
        // Kích hoạt lại tenant đang dùng thử → quay về Dùng thử, không tự lên Hoạt động
        status: to === "ACTIVE" && t.subscriptionStatus === "TRIALING" ? "TRIAL" : (to as "ACTIVE" | "SUSPENDED"),
        statusReason: to === "SUSPENDED" ? reason : null,
        subscriptionStatus: to === "ACTIVE" && t.subscriptionStatus !== "TRIALING" ? "ACTIVE" : t.subscriptionStatus,
      },
    }),
    db.auditLog.create({
      data: {
        actorEmail: actor.email ?? "unknown",
        action: to === "SUSPENDED" ? "tenant.suspend" : "tenant.activate",
        entityType: "Tenant",
        entityId: id,
        tenantId: id,
        data: { from: t.status, to, reason },
      },
    }),
  ]);
  revalidatePath("/tenants");
  revalidatePath(`/tenants/${t.code}`);
  revalidatePath("/control-tower");
}

export async function toggleEntitlement(formData: FormData): Promise<void> {
  const actor = await requirePlatformAdmin();
  const tenantId = String(formData.get("tenantId") || "");
  const feature = String(formData.get("feature") || "");
  if (!FEATURES.some((f) => f.feature === feature)) return;

  const ent = await db.entitlement.findUnique({
    where: { tenantId_feature: { tenantId, feature } },
    include: { tenant: { select: { code: true } } },
  });
  if (!ent) return;
  const def = FEATURES.find((f) => f.feature === feature)!;
  const enabled = !ent.enabled;

  await db.$transaction([
    db.entitlement.update({
      where: { tenantId_feature: { tenantId, feature } },
      data: { enabled, limit: enabled && ent.limit == null && def.defaultLimit ? BigInt(def.defaultLimit) : ent.limit },
    }),
    db.auditLog.create({
      data: {
        actorEmail: actor.email ?? "unknown",
        action: enabled ? "entitlement.enable" : "entitlement.disable",
        entityType: "Entitlement",
        entityId: `${tenantId}:${feature}`,
        tenantId,
        data: { feature },
      },
    }),
  ]);
  revalidatePath(`/tenants/${ent.tenant.code}`);
}
