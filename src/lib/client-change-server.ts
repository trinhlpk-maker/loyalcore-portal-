// Phần chỉ chạy trên server cho yêu cầu thay đổi client: đọc ảnh chụp hiện tại, ngữ cảnh kiểm tra, kiểm cần DB.
import type { Prisma, PrismaClient } from "@prisma/client";
import type { ChangeContext, Section, SectionState } from "./client-change";

export type Tx = Prisma.TransactionClient | PrismaClient;

export const iso = (d?: Date | null) => (d ? new Date(d.getTime() + 7 * 3600_000).toISOString().slice(0, 10) : "");
export const day = (s: string) => new Date(s + "T00:00:00+07:00");

export async function loadClient(tx: Tx, where: { id: string } | { code: string }) {
  return tx.client.findUnique({
    where,
    include: {
      tenant: { select: { code: true, entitlements: { where: { enabled: true }, select: { feature: true } } } },
      legalEntities: { orderBy: { createdAt: "asc" } },
      contracts: { orderBy: { createdAt: "asc" } },
      contacts: { orderBy: [{ type: "asc" }, { name: "asc" }] },
      users: { where: { status: { not: "DISABLED" } }, orderBy: { createdAt: "asc" } },
    },
  });
}
export type Loaded = NonNullable<Awaited<ReturnType<typeof loadClient>>>;

/** Trạng thái hiện tại của một nhóm dữ liệu — cùng hình dạng với SectionState. */
export function snapshot(c: Loaded, section: Section): SectionState[Section] {
  switch (section) {
    case "PROFILE":
      return {
        name: c.name, markets: c.markets, locales: c.locales as ("vi-VN" | "en-US")[], timezone: c.timezone,
        businessRoles: c.businessRoles as SectionState["PROFILE"]["businessRoles"],
        productTiers: Array.isArray(c.productTiers) ? (c.productTiers as { name: string; bins: string }[]) : [],
      };
    case "LEGAL":
      return { entities: c.legalEntities.map((e) => ({ id: e.id, name: e.name, taxId: e.taxId, regAddress: e.regAddress, billingAddress: e.billingAddress ?? "" })) };
    case "CONTRACTS":
      return {
        contracts: c.contracts.map((k) => ({
          id: k.id, number: k.number, type: k.type, legalEntityId: k.legalEntityId ?? "",
          effectiveFrom: iso(k.effectiveFrom), expiresAt: iso(k.expiresAt), documentName: k.documentName ?? "",
        })),
      };
    case "CONTACTS":
      return { contacts: c.contacts.map((x) => ({ id: x.id, type: x.type, name: x.name, email: x.email, phone: x.phone ?? "" })) };
    case "FINANCE":
      return {
        billingMode: c.billingMode, creditLimit: c.creditLimit != null ? Number(c.creditLimit) : null, billingCycle: c.billingCycle,
        financeFrom: iso(c.financeEffectiveAt), walletName: c.walletName ?? "", spendPolicy: c.spendPolicy,
        requireAllocation: c.requireAllocation, reservation: c.reservation, overspend: c.overspend,
      };
    case "CAPABILITIES":
      return { capabilities: c.capabilities, permissions: (c.permissions as Record<string, boolean> | null) ?? {}, campaignApproval: c.campaignApproval };
    case "ADMINS":
      return { admins: c.users.filter((u) => u.role === "CLIENT_ADMIN").map((u) => ({ id: u.id, name: u.name, email: u.email })) };
  }
}

export function context(c: Loaded, section: Section): ChangeContext {
  const listIds: Partial<Record<Section, string[]>> = {
    LEGAL: c.legalEntities.map((e) => e.id),
    CONTRACTS: c.contracts.map((k) => k.id),
    CONTACTS: c.contacts.map((x) => x.id),
    ADMINS: c.users.filter((u) => u.role === "CLIENT_ADMIN").map((u) => u.id),
  };
  return {
    industry: c.industry,
    beforeIds: listIds[section] ?? [],
    legalEntityIds: c.legalEntities.map((e) => e.id),
    tenantFeatures: c.tenant.entitlements.map((e) => e.feature),
    hasTenantAdmin: c.users.some((u) => u.role === "TENANT_ADMIN"),
  };
}

/** Kiểm thêm những gì cần DB: email admin mới chưa ai dùng, id thuộc đúng client, email admin cũ không đổi. */
export async function checkDb(tx: Tx, c: Loaded, section: Section, after: SectionState[Section]): Promise<Record<string, string>> {
  const errs: Record<string, string> = {};
  const owned = (ids: (string | undefined)[], have: string[]) => ids.every((id) => !id || have.includes(id));
  if (section === "LEGAL" && !owned((after as SectionState["LEGAL"]).entities.map((e) => e.id), c.legalEntities.map((e) => e.id))) errs.entities = "foreign";
  if (section === "CONTRACTS" && !owned((after as SectionState["CONTRACTS"]).contracts.map((e) => e.id), c.contracts.map((e) => e.id))) errs.contracts = "foreign";
  if (section === "CONTACTS" && !owned((after as SectionState["CONTACTS"]).contacts.map((e) => e.id), c.contacts.map((e) => e.id))) errs.contacts = "foreign";
  if (section === "ADMINS") {
    const admins = (after as SectionState["ADMINS"]).admins;
    const current = new Map(c.users.filter((u) => u.role === "CLIENT_ADMIN").map((u) => [u.id, u]));
    if (admins.some((a) => a.id && (!current.has(a.id) || current.get(a.id)!.email !== a.email))) errs.admins = "emailImmutable";
    const fresh = admins.filter((a) => !a.id).map((a) => a.email);
    if (fresh.length && (await tx.user.findFirst({ where: { email: { in: fresh } }, select: { id: true } }))) errs.admins = "adminEmailTaken";
  }
  return errs;
}

