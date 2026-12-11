import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { getLang, makeT } from "@/lib/i18n";
import { requirePlatformAdmin } from "@/lib/session";
import { db } from "@/lib/db";
import { OnboardClientWizard, type DraftSeed, type TenantOption } from "./wizard";

export const metadata: Metadata = { title: "Onboard client" };

export default async function NewClientPage({ searchParams }: { searchParams: Promise<{ tenant?: string; draft?: string }> }) {
  await requirePlatformAdmin();
  const lang = await getLang();
  const T = makeT(lang);
  const sp = await searchParams;

  // Chỉ tenant đang Hoạt động / Dùng thử mới onboard được client
  const tenants = await db.tenant.findMany({
    where: { status: { in: ["ACTIVE", "TRIAL"] } },
    orderBy: { name: "asc" },
    select: {
      code: true, name: true, currency: true, timezone: true, clientsCap: true, structureMode: true,
      entitlements: { where: { enabled: true }, select: { feature: true } },
      users: { where: { role: "TENANT_ADMIN" }, select: { id: true, name: true, email: true } },
      _count: { select: { clients: { where: { status: { not: "INACTIVE" } } } } },
    },
  });
  const options: TenantOption[] = tenants.map((t) => ({
    code: t.code, name: t.name, currency: t.currency, timezone: t.timezone, structureMode: t.structureMode,
    clientsCap: t.clientsCap, clientsUsed: t._count.clients,
    features: t.entitlements.map((e) => e.feature), tenantAdmins: t.users,
  }));

  // Hoàn thiện client nháp (vd. Default Client tự tạo, hoặc hồ sơ bị từ chối)
  let draft: DraftSeed | null = null;
  if (sp.draft) {
    const c = await db.client.findUnique({
      where: { code: sp.draft },
      include: { tenant: { select: { code: true } }, legalEntities: true, contracts: true, contacts: true, users: { where: { role: "CLIENT_ADMIN" } } },
    });
    if (c && c.status === "DRAFT") {
      const le = c.legalEntities[0];
      const ct = c.contracts[0];
      const pc = c.contacts.find((x) => x.type === "PRIMARY");
      const iso = (d?: Date | null) => (d ? new Date(d.getTime() + 7 * 3600_000).toISOString().slice(0, 10) : "");
      draft = {
        tenantCode: c.tenant.code, code: c.code, name: c.name, statusReason: c.statusReason,
        industry: c.industry ?? "", markets: c.markets, locales: c.locales, currency: c.currency, timezone: c.timezone,
        productTiers: Array.isArray(c.productTiers) ? (c.productTiers as { name: string; bins: string }[]) : [],
        leName: le?.name ?? "", taxId: le?.taxId ?? "", regAddress: le?.regAddress ?? "", billingAddress: le?.billingAddress ?? "",
        contractNumber: ct?.number ?? "", contractType: ct?.type ?? "MASTER_SERVICE_AGREEMENT",
        contractFrom: iso(ct?.effectiveFrom), contractTo: iso(ct?.expiresAt), contractDoc: ct?.documentName ?? "",
        billingMode: c.billingMode, creditLimit: c.creditLimit ? Number(c.creditLimit) : 0, billingCycle: c.billingCycle,
        financeFrom: iso(c.financeEffectiveAt),
        permissions: (c.permissions as Record<string, boolean> | null) ?? null, campaignApproval: c.campaignApproval,
        capabilities: c.capabilities, businessRoles: c.businessRoles,
        walletName: c.walletName ?? "", spendPolicy: c.spendPolicy, requireAllocation: c.requireAllocation,
        reservation: c.reservation, overspend: c.overspend,
        admins: c.users.map((u) => ({ name: u.name, email: u.email })),
        contactName: pc?.name ?? "", contactEmail: pc?.email ?? "", contactPhone: pc?.phone ?? "",
      };
    }
  }

  const initialTenant = draft?.tenantCode ?? (options.some((o) => o.code === sp.tenant) ? sp.tenant! : "");

  return (
    <>
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] text-muted">
        <Link href="/clients" className="hover:text-primary">{T("Client", "Clients")}</Link>
        <ChevronRight size={14} aria-hidden />
        <span className="text-ink">{draft ? T("Hoàn thiện onboarding", "Continue onboarding") : T("Onboard client", "Onboard client")}</span>
      </nav>
      <div>
        <h1 className="text-[28px] font-semibold tracking-tight">{draft ? T(`Hoàn thiện ${draft.name}`, `Complete ${draft.name}`) : T("Onboard client", "Onboard client")}</h1>
        <p className="mt-1 text-muted">
          {T(
            "Tạo tổ chức khách hàng dưới một tenant: hồ sơ, pháp lý, tài chính, năng lực và quản trị viên. Hồ sơ được gửi duyệt (maker-checker) trước khi hoạt động.",
            "Create a customer organization under a tenant: profile, legal, finance, capabilities and admins. The record goes to approval (maker-checker) before it becomes active.",
          )}
        </p>
      </div>
      {options.length === 0 ? (
        <div className="glass rounded-[var(--radius-card)] p-6 text-muted">
          {T("Chưa có tenant nào đang hoạt động để onboard client.", "No active tenant to onboard a client under.")}{" "}
          <Link className="text-primary underline" href="/tenants/new">{T("Tạo tenant", "Create a tenant")}</Link>
        </div>
      ) : (
        <OnboardClientWizard lang={lang} tenants={options} initialTenant={initialTenant} draft={draft} />
      )}
    </>
  );
}
