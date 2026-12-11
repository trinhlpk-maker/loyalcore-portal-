import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2, ChevronRight, Circle, Clock, Lock, Pencil } from "lucide-react";
import { db } from "@/lib/db";
import { getLang, makeT } from "@/lib/i18n";
import { requirePlatformAdmin } from "@/lib/session";
import { FEATURES, TIMEZONES } from "@/lib/catalog";
import { CAPABILITY_GROUPS, INDUSTRY_LABEL, MARKETS, OPERATING_MODELS, PERMISSIONS, clientLabel, readiness } from "@/lib/client-catalog";
import { cn, fmtDate, fmtDateTime, fmtNum, initials } from "@/lib/format";
import { CLIENT_STATUS_TONE } from "@/lib/status";
import { Badge, Card } from "@/components/ui";
import { ClientLifecycle } from "./lifecycle";
import { DiffTable } from "./diff-table";
import { ReviewActions } from "./review-actions";
import { SECTION_LABEL, diffSection, type Section } from "@/lib/client-change";

export async function generateMetadata({ params }: { params: Promise<{ code: string }> }): Promise<Metadata> {
  return { title: (await params).code };
}

const TABS = ["overview", "legal", "contracts", "finance", "capabilities", "users", "changes", "audit"] as const;

export default async function ClientDetailPage({ params, searchParams }: { params: Promise<{ code: string }>; searchParams: Promise<{ tab?: string }> }) {
  const me = await requirePlatformAdmin();
  const lang = await getLang();
  const T = makeT(lang);
  const L = (v: string | null | undefined) => clientLabel(v, lang);
  const { code } = await params;
  const { tab: rawTab } = await searchParams;
  const tab = (TABS as readonly string[]).includes(rawTab ?? "") ? rawTab! : "overview";

  const c = await db.client.findUnique({
    where: { code: decodeURIComponent(code) },
    include: {
      tenant: { select: { code: true, name: true, status: true, entitlements: { where: { enabled: true }, select: { feature: true } } } },
      legalEntities: { orderBy: { createdAt: "asc" } },
      contracts: { orderBy: { effectiveFrom: "desc" }, include: { legalEntity: { select: { name: true } } } },
      contacts: true,
      users: { orderBy: { createdAt: "asc" } },
      auditLogs: { orderBy: { createdAt: "desc" }, take: 50 },
      changeRequests: { orderBy: { requestedAt: "desc" }, take: 30 },
    },
  });
  if (!c) notFound();

  const pendingBySection = new Map(c.changeRequests.filter((r) => r.status === "PENDING").map((r) => [r.section, r]));
  const editable = c.status === "ACTIVE" || c.status === "SUSPENDED";
  // Nút "Đề xuất thay đổi" trên từng nhóm — hoặc báo đang có yêu cầu chờ duyệt
  const EditLink = ({ section }: { section: Section }) =>
    !editable ? null : pendingBySection.has(section) ? (
      <Link href={`/clients/${c.code}?tab=changes`} className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[12.5px] font-medium text-amber-800">
        <Clock size={13} aria-hidden /> {T("Đang chờ duyệt", "Pending review")}
      </Link>
    ) : (
      <Link href={`/clients/${c.code}/change?section=${section}`} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-[12.5px] font-medium hover:border-primary hover:text-primary">
        <Pencil size={13} aria-hidden /> {T("Đề xuất thay đổi", "Propose change")}
      </Link>
    );
  const leNames = Object.fromEntries(c.legalEntities.map((e) => [e.id, e.name]));

  const admins = c.users.filter((u) => u.role === "CLIENT_ADMIN" || u.role === "TENANT_ADMIN");
  const ready = readiness({
    industry: c.industry, markets: c.markets, legalEntities: c.legalEntities.length, contracts: c.contracts.length,
    hasFinance: !!c.billingMode && (c.billingMode === "PREPAID" || c.creditLimit != null),
    admins: admins.length, primaryContact: c.contacts.some((x) => x.type === "PRIMARY"),
  });
  const statusLabel = L(c.status);
  const tenantEnt = new Set(c.tenant.entitlements.map((e) => e.feature));
  const perms = (c.permissions as Record<string, boolean> | null) ?? {};
  const tiers = Array.isArray(c.productTiers) ? (c.productTiers as { name: string; bins: string }[]) : [];
  const featureName = (f: string) => FEATURES.find((x) => x.feature === f)?.[lang] ?? f;
  const canApprove = c.submittedByEmail !== me.email;

  const tabLabel: Record<string, string> = {
    overview: T("Tổng quan", "Overview"),
    legal: T("Pháp nhân", "Legal entities"),
    contracts: T("Hợp đồng", "Contracts"),
    finance: T("Tài chính", "Finance profile"),
    capabilities: T("Năng lực", "Capabilities"),
    users: T("Người dùng & vai trò", "Users & roles"),
    changes: `${T("Yêu cầu thay đổi", "Change requests")}${pendingBySection.size ? ` (${pendingBySection.size})` : ""}`,
    audit: T("Nhật ký kiểm toán", "Audit log"),
  };

  const Row = ({ k, v, mono }: { k: string; v: React.ReactNode; mono?: boolean }) => (
    <div>
      <dt className="text-[12px] text-muted">{k}</dt>
      <dd className={cn("font-medium", mono && "font-mono")}>{v}</dd>
    </div>
  );

  return (
    <>
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] text-muted">
        <Link href="/clients" className="hover:text-primary">{T("Client", "Clients")}</Link>
        <ChevronRight size={14} aria-hidden />
        <span className="text-ink">{c.name}</span>
      </nav>

      <section className="glass flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-card)] p-6">
        <div className="flex items-center gap-4">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-primary text-[18px] font-semibold text-white" aria-hidden>{initials(c.name)}</span>
          <div>
            <h1 className="text-[26px] font-semibold tracking-tight">{c.name}</h1>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-[13px] text-muted">
              <span className="font-mono">{c.code}</span>·
              <Link href={`/tenants/${c.tenant.code}`} className="hover:text-primary">{c.tenant.name}</Link>·
              <span>{c.industry ? INDUSTRY_LABEL[c.industry][lang] : "—"}</span>·
              <Badge tone={CLIENT_STATUS_TONE[c.status]}>{statusLabel}</Badge>
            </div>
          </div>
        </div>
        <ClientLifecycle id={c.id} code={c.code} name={c.name} status={c.status} canApprove={canApprove} blockers={ready.blockers} lang={lang} />
      </section>

      {c.statusReason && (c.status === "SUSPENDED" || c.status === "DRAFT" || c.status === "INACTIVE") && (
        <div className={cn("rounded-2xl border px-5 py-3 text-[13.5px]", c.status === "DRAFT" ? "border-amber-200 bg-amber-50 text-amber-900" : "border-red-200 bg-red-50 text-red-800")} role="status">
          <strong>{c.status === "DRAFT" ? T("Bị trả về:", "Returned:") : statusLabel + ":"}</strong> {c.statusReason}
        </div>
      )}
      {c.status === "PENDING_APPROVAL" && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-3 text-[13.5px] text-amber-900" role="status">
          {T(`Gửi duyệt bởi ${c.submittedByEmail ?? "—"} lúc ${c.submittedAt ? fmtDateTime(c.submittedAt, lang) : "—"}.`, `Submitted by ${c.submittedByEmail ?? "—"} at ${c.submittedAt ? fmtDateTime(c.submittedAt, lang) : "—"}.`)}{" "}
          {!canApprove && T("Bạn không thể tự duyệt yêu cầu của mình.", "You cannot approve your own request.")}
        </div>
      )}
      {pendingBySection.size > 0 && tab !== "changes" && (
        <Link href={`/clients/${c.code}?tab=changes`} className="block rounded-2xl border border-amber-200 bg-amber-50 px-5 py-3 text-[13.5px] text-amber-900 hover:bg-amber-100" role="status">
          {T(`${pendingBySection.size} yêu cầu thay đổi đang chờ duyệt: `, `${pendingBySection.size} change request(s) pending review: `)}
          {[...pendingBySection.keys()].map((k) => SECTION_LABEL[k as Section][lang]).join(", ")} →
        </Link>
      )}
      {c.tenant.status === "SUSPENDED" && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-3 text-[13.5px] text-red-800" role="status">
          {T("Tenant đang tạm ngưng — client không vận hành được dù ở trạng thái nào.", "The tenant is suspended — the client cannot operate regardless of its status.")}
        </div>
      )}

      <div className="flex gap-1 overflow-x-auto border-b border-line" role="tablist">
        {TABS.map((k) => (
          <Link key={k} href={`/clients/${c.code}?tab=${k}`} role="tab" aria-selected={tab === k}
            className={cn("-mb-px whitespace-nowrap border-b-2 px-4 py-2.5 text-[13.5px]", tab === k ? "border-primary font-semibold text-primary" : "border-transparent text-muted hover:text-ink")}>
            {tabLabel[k]}
          </Link>
        ))}
      </div>

      {tab === "overview" && (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <Card title={T("Hồ sơ tổ chức", "Client profile")} action={<EditLink section="PROFILE" />}>
            <dl className="grid gap-x-6 gap-y-4 md:grid-cols-2">
              <Row k={T("Mã client", "Client code")} v={c.code} mono />
              <Row k="Tenant" v={<Link className="text-primary" href={`/tenants/${c.tenant.code}`}>{c.tenant.name}</Link>} />
              <Row k={T("Thị trường", "Markets")} v={c.markets.map((m) => MARKETS.find((x) => x[0] === m)?.[1][lang] ?? m).join(", ") || "—"} />
              <Row k={T("Ngôn ngữ", "Languages")} v={c.locales.join(", ") || "—"} />
              <Row k={T("Tiền tệ · Múi giờ", "Currency · Timezone")} v={`${c.currency} · ${TIMEZONES.find((z) => z[0] === c.timezone)?.[1] ?? c.timezone}`} />
              <Row k={T("Mô hình vận hành", "Operating model")} v={OPERATING_MODELS.find((m) => m.code === c.operatingModel)?.title ?? c.operatingModel} />
              <Row k={T("Vai trò nghiệp vụ", "Business roles")} v={c.businessRoles.join(", ") || "—"} />
              <Row k={T("Duyệt chiến dịch", "Campaign approval")} v={L(c.campaignApproval)} />
              {tiers.length > 0 && <Row k={T("Hạng thẻ", "Product tiers")} v={tiers.map((t) => `${t.name} (${t.bins})`).join("; ")} />}
              <Row k={T("Tạo bởi", "Created by")} v={`${c.createdByEmail ?? T("hệ thống", "system")} · ${fmtDate(c.createdAt, lang)}`} />
              {c.approvedByEmail && <Row k={T("Duyệt bởi", "Approved by")} v={`${c.approvedByEmail} · ${c.approvedAt ? fmtDate(c.approvedAt, lang) : ""}`} />}
            </dl>
          </Card>
          <Card title={T("Mức sẵn sàng", "Readiness")}>
            <div className="mb-3 flex items-center gap-3">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-line">
                <div className={cn("h-full rounded-full", ready.pct === 100 ? "bg-green-600" : "bg-primary")} style={{ width: `${ready.pct}%` }} />
              </div>
              <span className="text-[13px] font-semibold tabular-nums">{ready.pct}%</span>
            </div>
            <ul className="space-y-2 text-[13px]">
              {ready.items.map((i) => (
                <li key={i.key} className="flex items-center gap-2">
                  {i.ok ? <CheckCircle2 size={15} className="text-green-600" aria-hidden /> : <Circle size={15} className="text-muted" aria-hidden />}
                  <span className={i.ok ? "" : "text-muted"}>{i[lang]}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      )}

      {tab === "legal" && (
        <Card title={T("Pháp nhân", "Legal entities")} action={<EditLink section="LEGAL" />}>
          <ul className="divide-y divide-line">
            {c.legalEntities.map((le) => (
              <li key={le.id} className="grid gap-3 py-4 md:grid-cols-4">
                <Row k={T("Tên pháp nhân", "Legal name")} v={le.name} />
                <Row k={T("Mã số thuế", "Tax ID")} v={le.taxId} mono />
                <Row k={T("Địa chỉ đăng ký", "Registered address")} v={le.regAddress} />
                <Row k={T("Địa chỉ hoá đơn", "Billing address")} v={le.billingAddress || T("Như địa chỉ đăng ký", "Same as registered")} />
              </li>
            ))}
            {c.legalEntities.length === 0 && <li className="py-6 text-center text-muted">{T("Chưa có pháp nhân.", "No legal entity yet.")}</li>}
          </ul>
        </Card>
      )}

      {tab === "contracts" && (
        <Card title={T("Hợp đồng", "Contracts")} action={<EditLink section="CONTRACTS" />}>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13.5px]">
              <thead className="text-[12px] text-muted">
                <tr>
                  <th className="px-4 py-2 font-medium">{T("Số hợp đồng", "Number")}</th>
                  <th className="px-4 py-2 font-medium">{T("Loại", "Type")}</th>
                  <th className="px-4 py-2 font-medium">{T("Pháp nhân", "Legal entity")}</th>
                  <th className="px-4 py-2 font-medium">{T("Hiệu lực", "Effective")}</th>
                  <th className="px-4 py-2 font-medium">{T("Hết hạn", "Expires")}</th>
                  <th className="px-4 py-2 font-medium">{T("Tài liệu", "Document")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {c.contracts.map((k) => (
                  <tr key={k.id}>
                    <td className="px-4 py-3 font-mono">{k.number}</td>
                    <td className="px-4 py-3">{L(k.type)}</td>
                    <td className="px-4 py-3">{k.legalEntity?.name ?? "—"}</td>
                    <td className="whitespace-nowrap px-4 py-3">{fmtDate(k.effectiveFrom, lang)}</td>
                    <td className="whitespace-nowrap px-4 py-3">{fmtDate(k.expiresAt, lang)}</td>
                    <td className="px-4 py-3 text-muted">{k.documentName || "—"}</td>
                  </tr>
                ))}
                {c.contracts.length === 0 && <tr><td colSpan={6} className="py-6 text-center text-muted">{T("Chưa có hợp đồng.", "No contract yet.")}</td></tr>}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === "finance" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card title={T("Hồ sơ tài chính", "Finance profile")} action={<EditLink section="FINANCE" />}>
            <dl className="grid gap-x-6 gap-y-4 md:grid-cols-2">
              <Row k={T("Phương thức", "Billing mode")} v={L(c.billingMode)} />
              <Row k={T("Chu kỳ đối soát", "Billing cycle")} v={L(c.billingCycle)} />
              <Row k={T("Hạn mức tín dụng", "Credit limit")} v={c.creditLimit != null ? `${fmtNum(c.creditLimit, lang)} ${c.currency}` : "—"} />
              <Row k={T("Hiệu lực từ", "Effective from")} v={fmtDate(c.financeEffectiveAt, lang)} />
            </dl>
          </Card>
          <Card title={T("Chính sách ví", "Wallet policy")}>
            <dl className="grid gap-x-6 gap-y-4 md:grid-cols-2">
              <Row k={T("Tên ví", "Wallet name")} v={c.walletName || "—"} />
              <Row k={T("Chính sách chi", "Spend policy")} v={L(c.spendPolicy)} />
              <Row k={T("Khi vượt ngân sách", "On overspend")} v={L(c.overspend)} />
              <Row k={T("Phân bổ · Giữ chỗ", "Allocation · Reservation")} v={`${c.requireAllocation ? T("Bắt buộc", "Required") : T("Không", "No")} · ${c.reservation ? T("Có", "Yes") : T("Không", "No")}`} />
            </dl>
            <p className="mt-4 text-[12px] text-muted">{T("Ví thực (số dư, nạp, phân bổ) thuộc module Wallet — chưa triển khai.", "The actual wallet (balance, funding, allocation) belongs to the Wallet module — not built yet.")}</p>
          </Card>
        </div>
      )}

      {tab === "capabilities" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card title={T("Năng lực được cấp", "Granted capabilities")} action={<EditLink section="CAPABILITIES" />}>
            <ul className="space-y-3">
              {CAPABILITY_GROUPS.map((g) => (
                <li key={g.en}>
                  <div className="text-[13px] font-semibold">{g[lang]}</div>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {g.features.map((f) => (
                      c.capabilities.includes(f) ? <Badge key={f} tone="primary" dot={false}>{featureName(f)}</Badge>
                        : <span key={f} className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-0.5 text-[12px] text-muted">
                          {!tenantEnt.has(f) && <Lock size={11} aria-label={T("Tenant chưa có", "Not enabled for tenant")} />}{featureName(f)}
                        </span>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </Card>
          <Card title={T("Quyền vận hành", "Operating permissions")}>
            <ul className="space-y-2 text-[13px]">
              {PERMISSIONS.map(([k, label]) => (
                <li key={k} className="flex items-center gap-2">
                  {perms[k] ? <CheckCircle2 size={15} className="text-green-600" aria-hidden /> : <Circle size={15} className="text-muted" aria-hidden />}
                  <span className={perms[k] ? "" : "text-muted"}>{label}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      )}

      {tab === "users" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card title={T("Người dùng", "Users")} action={<EditLink section="ADMINS" />}>
            <ul className="divide-y divide-line">
              {c.users.map((u) => (
                <li key={u.id} className="flex items-center justify-between py-3">
                  <div>
                    <div className="font-medium">{u.name}</div>
                    <div className="text-[12.5px] text-muted">{u.email}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge tone="primary" dot={false}>{u.role === "CLIENT_ADMIN" ? "Client Admin" : u.role === "TENANT_ADMIN" ? "Tenant Admin" : u.role}</Badge>
                    <Badge tone={u.status === "ACTIVE" ? "success" : u.status === "INVITED" ? "info" : "neutral"}>
                      {u.status === "ACTIVE" ? T("Hoạt động", "Active") : u.status === "INVITED" ? T("Đã mời", "Invited") : T("Vô hiệu", "Disabled")}
                    </Badge>
                  </div>
                </li>
              ))}
              {c.users.length === 0 && <li className="py-6 text-center text-muted">—</li>}
            </ul>
          </Card>
          <Card title={T("Liên hệ", "Contacts")} action={<EditLink section="CONTACTS" />}>
            <ul className="divide-y divide-line">
              {c.contacts.map((x) => (
                <li key={x.id} className="py-3">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{x.name}</span>
                    <Badge tone="neutral" dot={false}>{L(x.type)}</Badge>
                  </div>
                  <div className="text-[12.5px] text-muted">{x.email}{x.phone ? ` · ${x.phone}` : ""}</div>
                </li>
              ))}
              {c.contacts.length === 0 && <li className="py-6 text-center text-muted">—</li>}
            </ul>
          </Card>
        </div>
      )}

      {tab === "changes" && (
        <div className="space-y-4">
          {!editable && (
            <p className="text-[13px] text-muted">{T("Yêu cầu thay đổi chỉ tạo được khi client Hoạt động hoặc Tạm ngưng.", "Change requests can be created only for Active or Suspended clients.")}</p>
          )}
          {c.changeRequests.map((r) => {
            const sec = r.section as Section;
            const tone = r.status === "PENDING" ? "warning" : r.status === "APPROVED" ? "success" : r.status === "REJECTED" ? "danger" : "neutral";
            const st = { PENDING: T("Chờ duyệt", "Pending"), APPROVED: T("Đã áp dụng", "Applied"), REJECTED: T("Từ chối", "Rejected"), CANCELLED: T("Đã huỷ", "Cancelled") }[r.status];
            return (
              <Card key={r.id}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-[16px] font-semibold">{SECTION_LABEL[sec][lang]}</h3>
                      <Badge tone={tone}>{st}</Badge>
                      {SECTION_LABEL[sec].risk === "high" && <Badge tone="danger" dot={false}>{T("Nhạy cảm", "Sensitive")}</Badge>}
                    </div>
                    <p className="mt-1 text-[12.5px] text-muted">
                      {r.requestedByEmail} · {fmtDateTime(r.requestedAt, lang)}
                      {r.reviewedByEmail && <> · {r.status === "APPROVED" ? T("duyệt bởi", "approved by") : T("xử lý bởi", "reviewed by")} {r.reviewedByEmail}{r.reviewedAt ? ` · ${fmtDateTime(r.reviewedAt, lang)}` : ""}</>}
                    </p>
                  </div>
                  {r.status === "PENDING" && <ReviewActions id={r.id} mine={r.requestedByEmail === me.email} lang={lang} />}
                </div>
                <p className="mt-3 text-[13.5px]"><span className="text-muted">{T("Lý do:", "Reason:")}</span> {r.reason}</p>
                {r.reviewNote && <p className="mt-1 text-[13.5px]"><span className="text-muted">{T("Ghi chú duyệt:", "Review note:")}</span> {r.reviewNote}</p>}
                <div className="mt-4"><DiffTable rows={diffSection(sec, r.before, r.after, lang, leNames)} lang={lang} /></div>
              </Card>
            );
          })}
          {c.changeRequests.length === 0 && (
            <Card><p className="py-4 text-center text-muted">{T("Chưa có yêu cầu thay đổi. Dùng nút \"Đề xuất thay đổi\" trên từng nhóm dữ liệu.", "No change requests yet. Use \"Propose change\" on any data group.")}</p></Card>
          )}
        </div>
      )}

      {tab === "audit" && (
        <Card title={T("Nhật ký kiểm toán", "Audit log")}>
          <ol className="space-y-3">
            {c.auditLogs.map((a) => (
              <li key={a.id} className="flex gap-4 rounded-xl border border-line bg-white px-4 py-3 text-[13px]">
                <span className="w-36 shrink-0 tabular-nums text-muted">{fmtDateTime(a.createdAt, lang)}</span>
                <span className="font-mono text-primary">{a.action}</span>
                <span className="text-muted">{a.actorEmail}</span>
                {a.data && <code className="ml-auto max-w-md truncate text-[11.5px] text-muted">{JSON.stringify(a.data)}</code>}
              </li>
            ))}
            {c.auditLogs.length === 0 && <li className="py-6 text-center text-muted">{T("Chưa có sự kiện.", "No events yet.")}</li>}
          </ol>
        </Card>
      )}
    </>
  );
}
