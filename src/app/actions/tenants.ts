"use server";

import { revalidatePath } from "next/cache";
import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { requirePlatformAdmin } from "@/lib/session";
import { createTenantSchema, type CreateTenantInput } from "@/lib/validation";
import { FEATURES, PLANS, TRIAL_DAYS } from "@/lib/catalog";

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

  const existingAdmin = await db.user.findUnique({ where: { email: f.adminEmail }, select: { id: true } });
  if (existingAdmin) return { ok: false, error: "validation", fields: { adminEmail: "adminEmailTaken" } };

  const trialEndsAt = new Date(Date.now() + TRIAL_DAYS * 24 * 60 * 60 * 1000);
  const enabled = new Set(f.features);

  try {
    const tenant = await db.$transaction(async (tx) => {
      const t = await tx.tenant.create({
        data: {
          code: f.code,
          name: f.name,
          brand: f.brand || null,
          planCode: plan.code,
          status: "TRIAL",
          subscriptionStatus: "TRIALING",
          region: f.region,
          currency: f.currency,
          mfaRequired: f.mfaRequired,
          seatsCap: f.seats,
          seatsUsed: 1,
          clientsCap: plan.code === "ESSENTIAL" ? 1 : plan.code === "PROFESSIONAL" ? 3 : 20,
          trialEndsAt,
          activatedAt: new Date(),
          entitlements: {
            create: FEATURES.map((d) => ({
              feature: d.feature,
              enabled: enabled.has(d.feature),
              limit: d.defaultLimit != null && enabled.has(d.feature)
                ? BigInt(f.limits[d.feature] ?? d.defaultLimit)
                : null,
            })),
          },
          users: {
            create: { email: f.adminEmail, name: f.adminName, role: "TENANT_ADMIN", status: "INVITED" },
          },
        },
      });
      await tx.auditLog.create({
        data: {
          actorEmail: actor.email ?? "unknown",
          action: "tenant.create",
          entityType: "Tenant",
          entityId: t.id,
          tenantId: t.id,
          data: { code: f.code, plan: plan.code, seats: f.seats, features: f.features, admin: f.adminEmail },
        },
      });
      return t;
    });
    // TODO(phase 2): gửi email mời quản trị viên tenant qua dịch vụ email của UrBox.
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
        status: to as "ACTIVE" | "SUSPENDED",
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
