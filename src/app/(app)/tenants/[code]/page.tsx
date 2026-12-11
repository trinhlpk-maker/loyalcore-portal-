import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { db } from "@/lib/db";
import { getLang, makeT } from "@/lib/i18n";
import { requirePlatformAdmin } from "@/lib/session";
import { DATA_REGION_LABEL, FEATURES, MODULE_LABELS, ORG_TYPE_LABEL, TIMEZONES, enumLabel } from "@/lib/catalog";
import { cn, fmtDate, fmtDateTime, fmtNum, fmtUsd, initials } from "@/lib/format";
import { CLIENT_STATUS_TONE, SUB_STATUS, TENANT_STATUS } from "@/lib/status";
import { clientLabel } from "@/lib/client-catalog";
import { toggleEntitlement } from "@/app/actions/tenants";
import { Badge, Card, btn } from "@/components/ui";
import { StatusAction } from "../status-action";

export async function generateMetadata({ params }: { params: Promise<{ code: string }> }): Promise<Metadata> {
  return { title: (await params).code };
}

const TABS = ["overview", "clients", "entitlements", "users", "audit"] as const;

export default async function TenantDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ code: string }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  await requirePlatformAdmin();
  const lang = await getLang();
  const T = makeT(lang);
  const { code } = await params;
  const { tab: rawTab } = await searchParams;
  const tab = (TABS as readonly string[]).includes(rawTab ?? "") ? rawTab! : "overview";

  const t = await db.tenant.findUnique({
    where: { code: decodeURIComponent(code) },
    include: {
      plan: true,
      delegateOperator: { select: { name: true, email: true } },
      entitlements: true,
      users: { orderBy: { createdAt: "asc" } },
      clients: { orderBy: { createdAt: "asc" }, include: { _count: { select: { users: true, contracts: true } } } },
      auditLogs: { orderBy: { createdAt: "desc" }, take: 50 },
    },
  });
  if (!t) notFound();

  const st = TENANT_STATUS[t.status];
  const ents = new Map(t.entitlements.map((e) => [e.feature, e]));
  const enabled = t.entitlements.filter((e) => e.enabled).length;
  const tabLabel: Record<string, string> = {
    overview: T("Tổng quan", "Overview"),
    clients: `${T("Client", "Clients")} (${t.clients.length})`,
    entitlements: T("Quyền & hạn mức", "Entitlements & limits"),
    users: T("Người dùng", "Users"),
    audit: T("Nhật ký kiểm toán", "Audit log"),
  };

  return (
    <>
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] text-muted">
        <Link href="/tenants" className="hover:text-primary">{T("Tenant", "Tenants")}</Link>
        <ChevronRight size={14} aria-hidden />
        <span className="text-ink">{t.name}</span>
      </nav>

      <section className="glass flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-card)] p-6">
        <div className="flex items-center gap-4">
          <span className="grid h-14 w-14 place-items-center rounded-2xl text-[18px] font-semibold text-white" style={{ background: t.accent || "#842eda" }} aria-hidden>
            {initials(t.name)}
          </span>
          <div>
            <h1 className="text-[26px] font-semibold tracking-tight">{t.name}</h1>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-[13px] text-muted">
              <span className="font-mono">{t.code}</span>·<span>{t.plan.name}</span>·
              <Badge tone={st.tone}>{st[lang]}</Badge>
              <Badge tone={SUB_STATUS[t.subscriptionStatus]}>{t.subscriptionStatus}</Badge>
            </div>
          </div>
        </div>
        <StatusAction id={t.id} name={t.name} status={t.status} lang={lang} />
      </section>

      {t.status === "SUSPENDED" && t.statusReason && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-3 text-[13.5px] text-red-800" role="status">
          <strong>{T("Đang tạm ngưng:", "Suspended:")}</strong> {t.statusReason}
        </div>
      )}

      <div className="flex gap-1 border-b border-line" role="tablist">
        {TABS.map((k) => (
          <Link
            key={k}
            href={`/tenants/${t.code}?tab=${k}`}
            role="tab"
            aria-selected={tab === k}
            className={cn("-mb-px border-b-2 px-4 py-2.5 text-[13.5px]", tab === k ? "border-primary font-semibold text-primary" : "border-transparent text-muted hover:text-ink")}
          >
            {tabLabel[k]}
          </Link>
        ))}
      </div>

      {tab === "overview" && (
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            [T("Ghế đang dùng", "Seats used"), `${t.seatsUsed} / ${t.seatsCap}`, t.seatsUsed / Math.max(1, t.seatsCap)],
            [T("Client", "Clients"), `${t.clientsUsed} / ${t.clientsCap}`, t.clientsUsed / Math.max(1, t.clientsCap)],
            [T("Năng lực đang bật", "Capabilities on"), `${enabled} / ${FEATURES.length}`, enabled / FEATURES.length],
          ].map(([k, v, r], i) => (
            <Card key={k as string}>
              <div className="text-[13px] text-muted">{k}</div>
              <div className="mt-1 text-[28px] font-semibold tabular-nums">{v}</div>
              <div className="mt-3 h-1.5 rounded-full bg-line" aria-hidden>
                <div className={cn("h-full rounded-full", i < 2 && (r as number) > 0.9 ? "bg-red-500" : "bg-primary")} style={{ width: `${Math.min(100, (r as number) * 100)}%` }} />
              </div>
            </Card>
          ))}
          {(
            [
              [T("Định danh", "Identity"), [
                [T("Mã tenant (không đổi sau khi cấp)", "Tenant code (immutable after provisioning)"), t.code, true],
                [T("Tổ chức sở hữu", "Owner organization"), t.ownerOrganization || "—"],
                [T("Loại tổ chức", "Organization type"), ORG_TYPE_LABEL[t.organizationType][lang]],
                [T("Vùng dữ liệu", "Data region"), DATA_REGION_LABEL[t.dataRegion][lang]],
                [T("Khu vực", "Region"), t.region],
                [T("Múi giờ mặc định", "Default timezone"), TIMEZONES.find((z) => z[0] === t.timezone)?.[1] ?? t.timezone],
                [T("Ngôn ngữ mặc định", "Default language"), t.defaultLocale],
                [T("Tiền tệ mặc định", "Default currency"), t.currency],
                [T("Liên hệ kinh doanh", "Business contact"), [t.contactEmail, t.contactPhone].filter(Boolean).join(" · ") || "—"],
                [T("Tên hiển thị workspace", "Workspace display name"), t.workspaceDisplayName || "—"],
                [T("Thương hiệu", "Brand"), t.brand || "—"],
              ]],
              [T("Mô hình vận hành & vòng đời", "Operating model & lifecycle"), [
                [T("Cấu trúc tenant", "Tenant structure"), enumLabel(t.structureMode, lang)],
                [T("Mô hình quản trị", "Administration model"), enumLabel(t.administrationMode, lang)],
                [T("Cấp tổ chức", "Client provisioning"), enumLabel(t.defaultClientPolicy, lang)],
                [T("Tổ chức mặc định", "Default client"), t.defaultClientName ? `${t.defaultClientName} · ${T("chờ onboard", "pending onboarding")}` : "—"],
                [T("Vòng đời", "Lifecycle"), TENANT_STATUS[t.status][lang]],
                [T("Uỷ quyền LoyalCore", "LoyalCore delegation"), t.delegateOperator ? `${t.delegateOperator.name} · ${enumLabel(t.delegateScope, lang)} · ${T("đến", "until")} ${fmtDate(t.delegateUntil, lang)}` : "—"],
                [T("Xác thực", "Authentication"), t.mfaRequired ? T("Bắt buộc MFA", "MFA required") : T("Mật khẩu", "Password")],
                [T("Kích hoạt", "Activated"), fmtDate(t.activatedAt, lang)],
                [T("Ngày tạo", "Created"), fmtDate(t.createdAt, lang)],
              ]],
              [T("Đăng ký gói", "Subscription"), [
                [T("Gói", "Plan"), t.plan.name],
                [T("Loại đăng ký", "Subscription type"), enumLabel(t.subscriptionType, lang)],
                [T("Trạng thái đăng ký", "Subscription status"), t.subscriptionStatus],
                [T("Hiệu lực từ", "Effective"), fmtDate(t.termStart ?? t.activatedAt, lang)],
                [T("Kết thúc / gia hạn", "Ends / renews"), t.subscriptionType === "TRIAL" ? fmtDate(t.trialEndsAt, lang) : t.termEnd ? fmtDate(t.termEnd, lang) : T("Không thời hạn", "Open-ended")],
                [T("Chính sách gia hạn", "Renewal policy"), enumLabel(t.renewalPolicy, lang)],
                [T("Chu kỳ thanh toán", "Billing cycle"), enumLabel(t.billingCycle, lang)],
                ["MRR", t.mrrUsd ? fmtUsd(t.mrrUsd) : "—"],
                [T("Mã tham chiếu", "Reference"), t.subscriptionReference || "—", !!t.subscriptionReference],
                [T("Ghi chú thương mại", "Commercial notes"), t.commercialNotes || "—"],
              ]],
            ] as [string, [string, string, boolean?][]][]
          ).map(([title, rows]) => (
            <Card key={title} title={title} className="lg:col-span-3">
              <dl className="grid gap-x-8 gap-y-4 text-[13.5px] md:grid-cols-3">
                {rows.map(([k, v, mono]) => (
                  <div key={k}>
                    <dt className="text-muted">{k}</dt>
                    <dd className={cn("font-medium break-words", mono && "font-mono text-[12.5px]")}>{v}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          ))}
        </div>
      )}

      {tab === "entitlements" && (
        <Card title={T("Quyền & hạn mức", "Entitlements & limits")}>
          <div className="overflow-x-auto rounded-2xl border border-line bg-white/70">
            <table className="w-full text-left text-[13.5px]">
              <thead className="text-[12.5px] text-muted">
                <tr className="border-b border-line">
                  <th className="px-4 py-3 font-medium">{T("Năng lực", "Capability")}</th>
                  <th className="px-4 py-3 font-medium">Module</th>
                  <th className="px-4 py-3 font-medium">{T("Hạn mức", "Limit")}</th>
                  <th className="px-4 py-3 font-medium">{T("Trạng thái", "Status")}</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {FEATURES.map((d) => {
                  const e = ents.get(d.feature);
                  const on = !!e?.enabled;
                  return (
                    <tr key={d.feature} className="border-b border-line/70 last:border-0">
                      <td className="px-4 py-3">
                        <div className="font-medium">{lang === "vi" ? d.vi : d.en}</div>
                        <div className="font-mono text-[11px] text-muted">{d.feature}</div>
                      </td>
                      <td className="px-4 py-3">{MODULE_LABELS[d.module][lang]}</td>
                      <td className="px-4 py-3 tabular-nums">{on && e?.limit != null ? `${fmtNum(e.limit, lang)} ${d.limitLabel ?? ""}` : "—"}</td>
                      <td className="px-4 py-3">{on ? <Badge tone="success">{T("Bật", "On")}</Badge> : <Badge>{T("Tắt", "Off")}</Badge>}</td>
                      <td className="px-4 py-3 text-right">
                        {e && (
                          <form action={toggleEntitlement}>
                            <input type="hidden" name="tenantId" value={t.id} />
                            <input type="hidden" name="feature" value={d.feature} />
                            <button className="text-[13px] font-medium text-primary hover:underline">{on ? T("Tắt", "Disable") : T("Bật", "Enable")}</button>
                          </form>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === "clients" && (
        <Card
          title={T("Client của tenant", "Tenant clients")}
          action={
            t.status === "ACTIVE" || t.status === "TRIAL" ? (
              <Link href={`/clients/new?tenant=${t.code}`} className={btn.primary}>{T("Onboard client", "Onboard client")}</Link>
            ) : undefined
          }
        >
          <ul className="divide-y divide-line">
            {t.clients.map((c) => (
              <li key={c.id} className="flex items-center justify-between gap-3 py-3">
                <div>
                  <Link href={`/clients/${c.code}`} className="font-medium hover:text-primary">{c.name}</Link>
                  <div className="font-mono text-[12px] text-muted">{c.code}</div>
                </div>
                <div className="flex items-center gap-3 text-[12.5px] text-muted">
                  <span>{c._count.contracts} {T("hợp đồng", "contract(s)")}</span>
                  <span>{c._count.users} {T("người dùng", "user(s)")}</span>
                  <Badge tone={CLIENT_STATUS_TONE[c.status]}>{clientLabel(c.status, lang)}</Badge>
                  {c.status === "DRAFT" && <Link href={`/clients/new?draft=${c.code}`} className="text-primary hover:underline">{T("Hoàn thiện", "Complete")}</Link>}
                </div>
              </li>
            ))}
            {t.clients.length === 0 && <li className="py-6 text-center text-muted">{T("Chưa có client.", "No clients yet.")}</li>}
          </ul>
          <p className="mt-3 text-[12px] text-muted">{T(`Hạn mức: ${t.clientsUsed}/${t.clientsCap} client (không tính client Ngừng hoạt động).`, `Limit: ${t.clientsUsed}/${t.clientsCap} clients (inactive clients excluded).`)}</p>
        </Card>
      )}

      {tab === "users" && (
        <Card title={T("Người dùng tenant", "Tenant users")}>
          <ul className="divide-y divide-line">
            {t.users.map((u) => (
              <li key={u.id} className="flex items-center justify-between py-3">
                <div>
                  <div className="font-medium">{u.name}</div>
                  <div className="text-[12.5px] text-muted">{u.email}</div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge tone="primary" dot={false}>{u.role === "TENANT_ADMIN" ? T("Quản trị tenant", "Tenant Admin") : u.role === "CLIENT_ADMIN" ? "Client Admin" : u.role}</Badge>
                  <Badge tone={u.status === "ACTIVE" ? "success" : u.status === "INVITED" ? "info" : "neutral"}>
                    {u.status === "ACTIVE" ? T("Hoạt động", "Active") : u.status === "INVITED" ? T("Đã mời", "Invited") : T("Vô hiệu", "Disabled")}
                  </Badge>
                </div>
              </li>
            ))}
            {t.users.length === 0 && <li className="py-6 text-center text-muted">—</li>}
          </ul>
        </Card>
      )}

      {tab === "audit" && (
        <Card title={T("Nhật ký kiểm toán", "Audit log")}>
          <ol className="space-y-3">
            {t.auditLogs.map((a) => (
              <li key={a.id} className="flex gap-4 rounded-xl border border-line bg-white px-4 py-3 text-[13px]">
                <span className="w-36 shrink-0 tabular-nums text-muted">{fmtDateTime(a.createdAt, lang)}</span>
                <span className="font-mono text-primary">{a.action}</span>
                <span className="text-muted">{a.actorEmail}</span>
                {a.data && <code className="ml-auto max-w-md truncate text-[11.5px] text-muted">{JSON.stringify(a.data)}</code>}
              </li>
            ))}
            {t.auditLogs.length === 0 && <li className="py-6 text-center text-muted">{T("Chưa có sự kiện.", "No events yet.")}</li>}
          </ol>
        </Card>
      )}
    </>
  );
}
