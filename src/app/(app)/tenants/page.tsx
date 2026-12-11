import Link from "next/link";
import type { Metadata } from "next";
import { Plus, Search } from "lucide-react";
import type { Prisma, TenantStatus } from "@prisma/client";
import { db } from "@/lib/db";
import { getLang, makeT } from "@/lib/i18n";
import { requirePlatformAdmin } from "@/lib/session";
import { fmtDate, fmtUsd, initials } from "@/lib/format";
import { SUB_STATUS, TENANT_STATUS } from "@/lib/status";
import { Badge, Card, PageHero, btn, input, select } from "@/components/ui";
import { StatusAction } from "./status-action";

export const metadata: Metadata = { title: "Tenants" };

const STATUSES: TenantStatus[] = ["ACTIVE", "TRIAL", "SUSPENDED", "TERMINATED"];

export default async function TenantsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string }>;
}) {
  await requirePlatformAdmin();
  const lang = await getLang();
  const T = makeT(lang);
  const { q = "", status = "" } = await searchParams;

  const where: Prisma.TenantWhereInput = {};
  if (q.trim()) {
    where.OR = [
      { name: { contains: q.trim(), mode: "insensitive" } },
      { code: { contains: q.trim(), mode: "insensitive" } },
      { ownerOrganization: { contains: q.trim(), mode: "insensitive" } },
      { users: { some: { role: "TENANT_ADMIN", email: { contains: q.trim(), mode: "insensitive" } } } },
    ];
  }
  if (STATUSES.includes(status as TenantStatus)) where.status = status as TenantStatus;

  const tenants = await db.tenant.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: {
      plan: true,
      users: { where: { role: "TENANT_ADMIN" }, select: { email: true }, orderBy: { createdAt: "asc" } },
    },
  });

  return (
    <>
      <PageHero
        title={T("Tenant", "Tenants")}
        subtitle={T(
          "Mỗi tenant là một tài khoản SaaS độc lập — ranh giới dữ liệu, gói, quyền và hạn mức riêng.",
          "Each tenant is an isolated SaaS account — its own data boundary, plan, entitlements and limits.",
        )}
        action={
          <Link href="/tenants/new" className={btn.white}>
            <Plus size={16} /> {T("Tạo tenant", "New Tenant")}
          </Link>
        }
      />

      <Card title={T("Danh bạ tenant", "Tenant directory")}>
        <form className="mb-4 flex flex-wrap items-center gap-3" role="search">
          <div className="relative min-w-[260px] flex-1">
            <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
            <input
              name="q"
              defaultValue={q}
              placeholder={T("Tìm tenant, mã, tổ chức sở hữu, email quản trị", "Search tenant, code, owner, admin email")}
              aria-label={T("Tìm tenant", "Search tenants")}
              className={input + " rounded-full pl-10"}
            />
          </div>
          <select name="status" defaultValue={status} aria-label={T("Trạng thái", "Status")} className={select}>
            <option value="">{T("Tất cả trạng thái", "All statuses")}</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>{TENANT_STATUS[s][lang]}</option>
            ))}
          </select>
          <button className={btn.secondary}>{T("Lọc", "Filter")}</button>
        </form>

        <div className="overflow-x-auto rounded-2xl border border-line bg-white/70">
          <table className="w-full min-w-[1400px] text-left text-[13.5px]">
            <thead className="text-[12.5px] text-muted">
              <tr className="border-b border-line">
                {[
                  T("Tenant", "Tenant"), T("Tổ chức sở hữu", "Owner organization"), T("Gói", "Plan"), T("Client", "Clients"), T("Trạng thái", "Status"),
                  T("Thuê bao", "Subscription"), T("Ghế", "Seats"), T("Khu vực", "Region"), T("Thời hạn", "Term"),
                  T("Quản trị tenant", "Tenant admin"), T("Ngày tạo", "Created"), "MRR", "",
                ].map((h, i) => (
                  <th key={i} scope="col" className="px-4 py-3 font-medium whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tenants.length === 0 && (
                <tr>
                  <td colSpan={13} className="px-4 py-12 text-center text-muted">
                    {T("Không có tenant khớp bộ lọc.", "No tenants match the filters.")}
                  </td>
                </tr>
              )}
              {tenants.map((t) => {
                const st = TENANT_STATUS[t.status];
                const term =
                  t.status === "TRIAL" && t.trialEndsAt
                    ? T("Dùng thử đến ", "Trial ends ") + fmtDate(t.trialEndsAt, lang)
                    : t.status === "SUSPENDED"
                      ? t.statusReason || T("Tạm ngưng", "Suspended")
                      : t.termStart && t.termEnd
                        ? `${fmtDate(t.termStart, lang)} – ${fmtDate(t.termEnd, lang)}`
                        : "—";
                return (
                  <tr key={t.id} className="border-b border-line/70 last:border-0 hover:bg-primary-50/40">
                    <td className="px-4 py-3">
                      <Link href={`/tenants/${t.code}`} className="flex items-center gap-3">
                        <span
                          className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-[12px] font-semibold text-white"
                          style={{ background: t.accent || "#842eda" }}
                          aria-hidden
                        >
                          {initials(t.name)}
                        </span>
                        <span>
                          <span className="block font-medium hover:text-primary">{t.name}</span>
                          <span className="block font-mono text-[11.5px] text-muted">{t.code}</span>
                        </span>
                      </Link>
                    </td>
                    <td className="px-4 py-3">{t.ownerOrganization || "—"}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{t.plan.name}</td>
                    <td className="px-4 py-3 tabular-nums whitespace-nowrap">{t.clientsUsed} / {t.clientsCap}</td>
                    <td className="px-4 py-3"><Badge tone={st.tone}>{st[lang]}</Badge></td>
                    <td className="px-4 py-3"><Badge tone={SUB_STATUS[t.subscriptionStatus]}>{t.subscriptionStatus}</Badge></td>
                    <td className="px-4 py-3 tabular-nums">{t.seatsUsed}/{t.seatsCap}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{t.region}</td>
                    <td className={"px-4 py-3 " + (t.status === "SUSPENDED" ? "min-w-[180px] text-red-700" : "whitespace-nowrap")}>{term}</td>
                    <td className="px-4 py-3">
                      {t.users[0]?.email ?? "—"}
                      {t.users.length > 1 && <span className="ml-1 text-[11px] text-muted">+{t.users.length - 1}</span>}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">{fmtDate(t.createdAt, lang)}</td>
                    <td className="px-4 py-3 tabular-nums">{t.mrrUsd ? fmtUsd(t.mrrUsd) : "—"}</td>
                    <td className="px-4 py-3 text-right">
                      <StatusAction id={t.id} name={t.name} status={t.status} lang={lang} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[12.5px] text-muted">
          {T(`Hiển thị ${tenants.length} tenant`, `Showing ${tenants.length} tenant(s)`)}
        </p>
      </Card>
    </>
  );
}
