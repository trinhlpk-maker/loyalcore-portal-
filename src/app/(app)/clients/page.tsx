import Link from "next/link";
import type { Metadata } from "next";
import { Plus, Search } from "lucide-react";
import type { ClientStatus, Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { getLang, makeT } from "@/lib/i18n";
import { requirePlatformAdmin } from "@/lib/session";
import { initials } from "@/lib/format";
import { INDUSTRY_LABEL, clientLabel, readiness, type IndustryCode } from "@/lib/client-catalog";
import { Badge, Card, PageHero, btn, input, select } from "@/components/ui";
import { CLIENT_STATUS_TONE } from "@/lib/status";

export const metadata: Metadata = { title: "Client Management" };

const STATUSES: ClientStatus[] = ["DRAFT", "PENDING_APPROVAL", "ACTIVE", "SUSPENDED", "INACTIVE"];

export default async function ClientsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; tenant?: string }>;
}) {
  await requirePlatformAdmin();
  const lang = await getLang();
  const T = makeT(lang);
  const { q = "", status = "", tenant = "" } = await searchParams;

  const where: Prisma.ClientWhereInput = {};
  if (q.trim()) {
    const s = q.trim();
    where.OR = [
      { name: { contains: s, mode: "insensitive" } },
      { code: { contains: s, mode: "insensitive" } },
      { contacts: { some: { email: { contains: s, mode: "insensitive" } } } },
    ];
  }
  if (STATUSES.includes(status as ClientStatus)) where.status = status as ClientStatus;
  if (tenant) where.tenant = { code: tenant };

  const [clients, tenants] = await Promise.all([
    db.client.findMany({
      where,
      orderBy: [{ status: "asc" }, { createdAt: "desc" }],
      include: {
        tenant: { select: { code: true, name: true } },
        contacts: { where: { type: "PRIMARY" }, select: { email: true } },
        users: { select: { email: true } },
        _count: { select: { legalEntities: true, contracts: true, users: true } },
      },
    }),
    db.tenant.findMany({ select: { code: true, name: true }, orderBy: { name: "asc" } }),
  ]);

  const pending = clients.filter((c) => c.status === "PENDING_APPROVAL").length;

  return (
    <>
      <PageHero
        title={T("Quản lý client", "Client Management")}
        subtitle={T(
          "Tổ chức (client) thuộc từng tenant — hồ sơ pháp lý, hợp đồng, tài chính, năng lực và quản trị viên.",
          "Clients under each tenant — legal, contract, finance, capabilities and administrators.",
        )}
        action={
          <Link href={tenant ? `/clients/new?tenant=${tenant}` : "/clients/new"} className={btn.white}>
            <Plus size={16} /> {T("Onboard client", "Onboard client")}
          </Link>
        }
      />

      {pending > 0 && !status && (
        <Link
          href="/clients?status=PENDING_APPROVAL"
          className="flex items-center justify-between rounded-2xl border border-amber-200 bg-amber-50 px-5 py-3 text-[13.5px] text-amber-900 hover:bg-amber-100"
        >
          <span>{T(`${pending} client đang chờ duyệt`, `${pending} client(s) awaiting approval`)}</span>
          <span className="font-medium">{T("Xem →", "Review →")}</span>
        </Link>
      )}

      <Card title={T("Danh bạ client", "Client directory")}>
        <form className="mb-4 flex flex-wrap items-center gap-3" role="search">
          <div className="relative min-w-[240px] flex-1">
            <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
            <input name="q" defaultValue={q} placeholder={T("Tìm client, mã, email liên hệ", "Search client, code, contact email")} aria-label={T("Tìm client", "Search clients")} className={input + " rounded-full pl-10"} />
          </div>
          <select name="tenant" defaultValue={tenant} aria-label="Tenant" className={select}>
            <option value="">{T("Tất cả tenant", "All tenants")}</option>
            {tenants.map((t) => <option key={t.code} value={t.code}>{t.name}</option>)}
          </select>
          <select name="status" defaultValue={status} aria-label={T("Trạng thái", "Status")} className={select}>
            <option value="">{T("Tất cả trạng thái", "All statuses")}</option>
            {STATUSES.map((s) => <option key={s} value={s}>{clientLabel(s, lang)}</option>)}
          </select>
          <button className={btn.secondary}>{T("Lọc", "Filter")}</button>
        </form>

        <div className="overflow-x-auto rounded-2xl border border-line bg-white/70">
          <table className="w-full min-w-[980px] text-left text-[13.5px]">
            <thead className="text-[12.5px] text-muted">
              <tr className="border-b border-line">
                {[
                  "Client", T("Loại hình", "Type"), "Tenant", T("Trạng thái", "Status"), T("Sẵn sàng", "Readiness"),
                  "Client admin", T("Hồ sơ", "Records"),
                ].map((h) => <th key={h} scope="col" className="px-4 py-3 font-medium whitespace-nowrap">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {clients.length === 0 && (
                <tr><td colSpan={7} className="px-4 py-12 text-center text-muted">{T("Không có client khớp bộ lọc.", "No clients match the filters.")}</td></tr>
              )}
              {clients.map((c) => {
                const r = readiness({
                  industry: c.industry, markets: c.markets, legalEntities: c._count.legalEntities, contracts: c._count.contracts,
                  hasFinance: c.billingMode === "PREPAID" || c.creditLimit != null, admins: c._count.users, primaryContact: c.contacts.length > 0,
                });
                return (
                  <tr key={c.id} className="border-b border-line/70 last:border-0 hover:bg-primary-50/40">
                    <td className="px-4 py-3">
                      <Link href={`/clients/${c.code}`} className="flex items-center gap-3">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary-100 text-[12px] font-semibold text-primary" aria-hidden>{initials(c.name)}</span>
                        <span>
                          <span className="block font-medium hover:text-primary">{c.name}</span>
                          <span className="block font-mono text-[11.5px] text-muted">{c.code}</span>
                        </span>
                      </Link>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">{c.industry ? INDUSTRY_LABEL[c.industry as IndustryCode][lang] : "—"}</td>
                    <td className="px-4 py-3 whitespace-nowrap"><Link href={`/tenants/${c.tenant.code}`} className="hover:text-primary">{c.tenant.name}</Link></td>
                    <td className="px-4 py-3"><Badge tone={CLIENT_STATUS_TONE[c.status]}>{clientLabel(c.status, lang)}</Badge></td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-16 rounded-full bg-line" aria-hidden><div className={"h-full rounded-full " + (r.pct === 100 ? "bg-green-600" : "bg-primary")} style={{ width: `${r.pct}%` }} /></div>
                        <span className="tabular-nums">{r.pct}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">{c.users[0]?.email ?? <span className="text-muted">{T("Chưa gán", "Not assigned")}</span>}</td>
                    <td className="px-4 py-3 whitespace-nowrap tabular-nums text-muted">
                      {c._count.legalEntities} {T("pháp nhân", "entity")} · {c._count.contracts} {T("HĐ", "contract")}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[12.5px] text-muted">{T(`Hiển thị ${clients.length} client`, `Showing ${clients.length} client(s)`)}</p>
      </Card>
    </>
  );
}
