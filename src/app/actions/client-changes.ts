"use server";

import { revalidatePath } from "next/cache";
import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { requirePlatformAdmin } from "@/lib/session";
import { SECTIONS, diffSection, sameState, validateSection, type Section, type SectionState } from "@/lib/client-change";
import { checkDb, context, day, loadClient, snapshot, type Loaded } from "@/lib/client-change-server";

export type ChangeResult<T = undefined> = { ok: true; data?: T } | { ok: false; error: string; fields?: Record<string, string> };

function revalidate(code: string, tenantCode: string) {
  revalidatePath(`/clients/${code}`);
  revalidatePath("/clients");
  revalidatePath(`/tenants/${tenantCode}`);
  revalidatePath("/control-tower");
}

const EDITABLE = ["ACTIVE", "SUSPENDED"];

/** Tạo yêu cầu thay đổi một nhóm dữ liệu. Chưa áp dụng cho tới khi người khác duyệt. */
export async function requestClientChange(clientCode: string, section: string, after: unknown, reason: string): Promise<ChangeResult<{ id: string }>> {
  const actor = await requirePlatformAdmin();
  if (!(SECTIONS as readonly string[]).includes(section)) return { ok: false, error: "section" };
  const s = section as Section;
  const why = (reason ?? "").trim();
  if (why.length < 5) return { ok: false, error: "validation", fields: { reason: "reason" } };

  const c = await loadClient(db, { code: clientCode });
  if (!c) return { ok: false, error: "notFound" };
  if (!EDITABLE.includes(c.status)) return { ok: false, error: "notEditable" };

  const v = validateSection(s, after, context(c, s));
  if (Object.keys(v.errors).length) return { ok: false, error: "validation", fields: v.errors };
  const data = v.data as SectionState[Section];
  const dbErr = await checkDb(db, c, s, data);
  if (Object.keys(dbErr).length) return { ok: false, error: "validation", fields: dbErr };

  const before = snapshot(c, s);
  if (sameState(s, before, data)) return { ok: false, error: "noChange" };

  try {
    const req = await db.$transaction(async (tx) => {
      // Mỗi nhóm chỉ có một yêu cầu chờ duyệt — tránh hai đề xuất ghi đè nhau
      if (await tx.clientChangeRequest.findFirst({ where: { clientId: c.id, section: s, status: "PENDING" }, select: { id: true } })) return null;
      const r = await tx.clientChangeRequest.create({
        data: { clientId: c.id, section: s, before: before as Prisma.InputJsonValue, after: data as Prisma.InputJsonValue, reason: why.slice(0, 500), requestedByEmail: actor.email ?? "unknown" },
      });
      await tx.auditLog.create({
        data: {
          actorEmail: actor.email ?? "unknown", action: "client.change.request", entityType: "ClientChangeRequest", entityId: r.id,
          tenantId: c.tenantId, clientId: c.id, data: { section: s, reason: why, diff: diffSection(s, before, data, "en") },
        },
      });
      return r;
    }, { isolationLevel: "Serializable" });
    if (!req) return { ok: false, error: "pendingExists" };
    revalidate(c.code, c.tenant.code);
    return { ok: true, data: { id: req.id } };
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2034") return { ok: false, error: "pendingExists" };
    throw e;
  }
}

/** Áp dụng trạng thái đề xuất vào DB (trong transaction duyệt). */
async function apply(tx: Prisma.TransactionClient, c: Loaded, section: Section, after: SectionState[Section]) {
  switch (section) {
    case "PROFILE": {
      const p = after as SectionState["PROFILE"];
      await tx.client.update({
        where: { id: c.id },
        data: {
          name: p.name, markets: p.markets, locales: p.locales, defaultLocale: p.locales[0], timezone: p.timezone, businessRoles: p.businessRoles,
          productTiers: c.industry === "BANKING" ? p.productTiers : Prisma.DbNull,
        },
      });
      return;
    }
    case "LEGAL":
      for (const e of (after as SectionState["LEGAL"]).entities) {
        const d = { name: e.name, taxId: e.taxId, regAddress: e.regAddress, billingAddress: e.billingAddress || null };
        if (e.id) await tx.legalEntity.update({ where: { id: e.id }, data: d });
        else await tx.legalEntity.create({ data: { ...d, clientId: c.id, country: c.markets[0] ?? "VN" } });
      }
      return;
    case "CONTRACTS":
      for (const k of (after as SectionState["CONTRACTS"]).contracts) {
        const d = {
          number: k.number, type: k.type, legalEntityId: k.legalEntityId || null, effectiveFrom: day(k.effectiveFrom),
          expiresAt: k.expiresAt ? day(k.expiresAt) : null, documentName: k.documentName || null,
        };
        if (k.id) await tx.contract.update({ where: { id: k.id }, data: d });
        else await tx.contract.create({ data: { ...d, clientId: c.id } });
      }
      return;
    case "CONTACTS": {
      const cs = (after as SectionState["CONTACTS"]).contacts;
      const keep = cs.map((x) => x.id).filter(Boolean) as string[];
      await tx.clientContact.deleteMany({ where: { clientId: c.id, id: { notIn: keep } } });
      for (const x of cs) {
        const d = { type: x.type, name: x.name, email: x.email, phone: x.phone || null };
        if (x.id) await tx.clientContact.update({ where: { id: x.id }, data: d });
        else await tx.clientContact.create({ data: { ...d, clientId: c.id } });
      }
      return;
    }
    case "FINANCE": {
      const f = after as SectionState["FINANCE"];
      await tx.client.update({
        where: { id: c.id },
        data: {
          billingMode: f.billingMode, billingCycle: f.billingCycle,
          creditLimit: f.billingMode === "POSTPAID" && f.creditLimit ? BigInt(f.creditLimit) : null,
          financeEffectiveAt: f.financeFrom ? day(f.financeFrom) : null, walletName: f.walletName || `${c.name} wallet`,
          spendPolicy: f.spendPolicy, requireAllocation: f.requireAllocation, reservation: f.reservation, overspend: f.overspend,
        },
      });
      return;
    }
    case "CAPABILITIES": {
      const p = after as SectionState["CAPABILITIES"];
      await tx.client.update({ where: { id: c.id }, data: { capabilities: p.capabilities, permissions: p.permissions, campaignApproval: p.campaignApproval } });
      return;
    }
    case "ADMINS": {
      const as = (after as SectionState["ADMINS"]).admins;
      const keep = as.map((a) => a.id).filter(Boolean) as string[];
      // Gỡ quyền = vô hiệu hoá tài khoản (giữ lịch sử), không xoá
      await tx.user.updateMany({ where: { clientId: c.id, role: "CLIENT_ADMIN", status: { not: "DISABLED" }, id: { notIn: keep } }, data: { status: "DISABLED" } });
      const now = new Date();
      for (const a of as) {
        if (a.id) await tx.user.update({ where: { id: a.id }, data: { name: a.name } });
        else await tx.user.create({ data: { email: a.email, name: a.name, role: "CLIENT_ADMIN", status: "INVITED", tenantId: c.tenantId, clientId: c.id, invitedAt: now } });
      }
      return;
    }
  }
}

/** Duyệt / từ chối yêu cầu. Người tạo yêu cầu không được tự duyệt (maker-checker). */
export async function reviewClientChange(requestId: string, decision: "APPROVE" | "REJECT", note?: string): Promise<ChangeResult> {
  const actor = await requirePlatformAdmin();
  const why = (note ?? "").trim().slice(0, 500);
  const r = await db.clientChangeRequest.findUnique({ where: { id: requestId } });
  if (!r) return { ok: false, error: "notFound" };
  if (r.status !== "PENDING") return { ok: false, error: "notPending" };
  if (r.requestedByEmail === actor.email) return { ok: false, error: "makerChecker" };
  if (decision === "REJECT" && why.length < 5) return { ok: false, error: "reason" };
  const s = r.section as Section;

  try {
    const res = await db.$transaction(async (tx) => {
      const c = await loadClient(tx, { id: r.clientId });
      if (!c) return { ok: false as const, error: "notFound" };
      if (decision === "APPROVE") {
        if (!EDITABLE.includes(c.status)) return { ok: false as const, error: "notEditable" };
        // Dữ liệu đã đổi kể từ khi tạo yêu cầu → không áp dụng đè
        if (!sameState(s, r.before, snapshot(c, s))) return { ok: false as const, error: "stale" };
        // Kiểm lại với bối cảnh hiện tại (vd. tenant vừa tắt một năng lực, email admin vừa bị dùng)
        const v = validateSection(s, r.after, context(c, s));
        const dbErr = Object.keys(v.errors).length ? v.errors : await checkDb(tx, c, s, v.data as SectionState[Section]);
        if (Object.keys(dbErr).length) return { ok: false as const, error: "invalidNow", fields: dbErr };
        await apply(tx, c, s, v.data as SectionState[Section]);
      }
      const done = await tx.clientChangeRequest.updateMany({
        where: { id: r.id, status: "PENDING" },
        data: { status: decision === "APPROVE" ? "APPROVED" : "REJECTED", reviewedByEmail: actor.email, reviewedAt: new Date(), reviewNote: why || null },
      });
      if (done.count !== 1) throw new Error("concurrent");
      await tx.auditLog.create({
        data: {
          actorEmail: actor.email ?? "unknown", action: decision === "APPROVE" ? "client.change.approve" : "client.change.reject",
          entityType: "ClientChangeRequest", entityId: r.id, tenantId: c.tenantId, clientId: c.id,
          data: { section: s, note: why || null, requestedBy: r.requestedByEmail, ...(decision === "APPROVE" ? { diff: diffSection(s, r.before, r.after, "en") } : {}) },
        },
      });
      return { ok: true as const, code: c.code, tenantCode: c.tenant.code };
    }, { isolationLevel: "Serializable" });
    if (!res.ok) return res;
    revalidate(res.code, res.tenantCode);
    return { ok: true };
  } catch (e) {
    if ((e instanceof Error && e.message === "concurrent") || (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2034"))
      return { ok: false, error: "notPending" };
    throw e;
  }
}

/** Người tạo huỷ yêu cầu của chính mình khi còn chờ duyệt. */
export async function cancelClientChange(requestId: string): Promise<ChangeResult> {
  const actor = await requirePlatformAdmin();
  const r = await db.clientChangeRequest.findUnique({ where: { id: requestId }, include: { client: { select: { code: true, tenantId: true, tenant: { select: { code: true } } } } } });
  if (!r) return { ok: false, error: "notFound" };
  if (r.requestedByEmail !== actor.email) return { ok: false, error: "notOwner" };
  const done = await db.clientChangeRequest.updateMany({ where: { id: r.id, status: "PENDING" }, data: { status: "CANCELLED", reviewedAt: new Date() } });
  if (done.count !== 1) return { ok: false, error: "notPending" };
  await db.auditLog.create({
    data: { actorEmail: actor.email ?? "unknown", action: "client.change.cancel", entityType: "ClientChangeRequest", entityId: r.id, tenantId: r.client.tenantId, clientId: r.clientId, data: { section: r.section } },
  });
  revalidate(r.client.code, r.client.tenant.code);
  return { ok: true };
}
