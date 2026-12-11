import Link from "next/link";
import type { Metadata } from "next";
import { db } from "@/lib/db";
import { getLang, makeT } from "@/lib/i18n";
import { requirePlatformAdmin } from "@/lib/session";
import { fmtDate, fmtDateTime, fmtUsd } from "@/lib/format";
import { TENANT_STATUS } from "@/lib/status";
import { SECTION_LABEL, type Section } from "@/lib/client-change";
import { Badge, Card, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Control Tower" };

export default async function ControlTowerPage() {
  await requirePlatformAdmin();
  const lang = await getLang();
  const T = makeT(lang);

  const soon = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);
  const [tenants, recent, pendingClients, pendingChanges] = await Promise.all([
    db.tenant.findMany({ include: { plan: true } }),
    db.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 8, include: { tenant: { select: { name: true, code: true } } } }),
    db.client.findMany({ where: { status: "PENDING_APPROVAL" }, orderBy: { submittedAt: "asc" }, include: { tenant: { select: { name: true } } } }),
    db.clientChangeRequest.findMany({ where: { status: "PENDING" }, orderBy: { requestedAt: "asc" }, include: { client: { select: { code: true, name: true } } } }),
  ]);

  const active = tenants.filter((t) => t.status === "ACTIVE");
  const mrr = active.reduce((s, t) => s + t.mrrUsd, 0);
  const seatsUsed = tenants.reduce((s, t) => s + t.seatsUsed, 0);
  const seatsCap = tenants.reduce((s, t) => s + t.seatsCap, 0);
  const attention = tenants.filter(
    (t) => t.status === "SUSPENDED" || t.subscriptionStatus === "PAST_DUE" || (t.status === "TRIAL" && t.trialEndsAt && t.trialEndsAt < soon),
  );

  const kpis = [
    [T("Tenant hoạt động", "Active tenants"), `${active.length}`, `${tenants.length} ${T("tổng", "total")}`],
    ["MRR", fmtUsd(mrr), T("từ tenant hoạt động", "from active tenants")],
    [T("Ghế đã dùng", "Seats in use"), `${seatsUsed}/${seatsCap}`, `${Math.round((seatsUsed / Math.max(1, seatsCap)) * 100)}%`],
    [T("Cần xử lý", "Needs attention"), `${attention.length + pendingClients.length + pendingChanges.length}`, T("tenant cần xử lý · client & thay đổi chờ duyệt", "tenant issues · client approvals & changes")],
  ];

  return (
    <>
      <PageHero title="Control Tower" subtitle={T("Sức khoẻ toàn nền tảng LoyalCore theo thời gian thực.", "Real-time health of the LoyalCore platform.")} />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {kpis.map(([k, v, s]) => (
          <Card key={k}>
            <div className="text-[13px] text-muted">{k}</div>
            <div className="mt-1 text-[30px] font-semibold tabular-nums">{v}</div>
            <div className="text-[12px] text-muted">{s}</div>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card title={T("Cần xử lý", "Needs attention")}>
          <ul className="divide-y divide-line">
            {attention.map((t) => (
              <li key={t.id} className="flex items-center justify-between gap-3 py-3">
                <Link href={`/tenants/${t.code}`} className="font-medium hover:text-primary">{t.name}</Link>
                <span className="flex items-center gap-2 text-[12.5px] text-muted">
                  {t.status === "TRIAL" && t.trialEndsAt && <>{T("Hết dùng thử", "Trial ends")} {fmtDate(t.trialEndsAt, lang)}</>}
                  {t.subscriptionStatus === "PAST_DUE" && <Badge tone="danger">PAST_DUE</Badge>}
                  <Badge tone={TENANT_STATUS[t.status].tone}>{TENANT_STATUS[t.status][lang]}</Badge>
                </span>
              </li>
            ))}
            {pendingClients.map((c) => (
              <li key={c.id} className="flex items-center justify-between gap-3 py-3">
                <Link href={`/clients/${c.code}`} className="font-medium hover:text-primary">
                  {c.name} <span className="text-[12.5px] font-normal text-muted">· {c.tenant.name}</span>
                </Link>
                <Badge tone="warning">{T("Client chờ duyệt", "Client pending approval")}</Badge>
              </li>
            ))}
            {pendingChanges.map((r) => (
              <li key={r.id} className="flex items-center justify-between gap-3 py-3">
                <Link href={`/clients/${r.client.code}?tab=changes`} className="font-medium hover:text-primary">
                  {r.client.name} <span className="text-[12.5px] font-normal text-muted">· {SECTION_LABEL[r.section as Section][lang]}</span>
                </Link>
                <Badge tone="warning">{T("Thay đổi chờ duyệt", "Change pending")}</Badge>
              </li>
            ))}
            {attention.length + pendingClients.length + pendingChanges.length === 0 && <li className="py-6 text-center text-muted">{T("Không có mục nào.", "All clear.")}</li>}
          </ul>
        </Card>
        <Card title={T("Hoạt động gần đây", "Recent activity")}>
          <ul className="space-y-2.5 text-[13px]">
            {recent.map((a) => (
              <li key={a.id} className="flex gap-3">
                <span className="w-32 shrink-0 tabular-nums text-muted">{fmtDateTime(a.createdAt, lang)}</span>
                <span className="font-mono text-primary">{a.action}</span>
                {a.tenant && <Link href={`/tenants/${a.tenant.code}`} className="truncate hover:text-primary">{a.tenant.name}</Link>}
              </li>
            ))}
            {recent.length === 0 && <li className="py-6 text-center text-muted">—</li>}
          </ul>
        </Card>
      </div>
    </>
  );
}
