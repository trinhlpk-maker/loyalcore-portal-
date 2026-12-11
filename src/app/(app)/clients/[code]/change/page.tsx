import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { db } from "@/lib/db";
import { getLang, makeT } from "@/lib/i18n";
import { requirePlatformAdmin } from "@/lib/session";
import { SECTIONS, SECTION_LABEL, type Section } from "@/lib/client-change";
import { loadClient, snapshot } from "@/lib/client-change-server";
import { btn } from "@/components/ui";
import { ChangeForm } from "./change-form";

export const metadata: Metadata = { title: "Change request" };

export default async function ClientChangePage({ params, searchParams }: { params: Promise<{ code: string }>; searchParams: Promise<{ section?: string }> }) {
  await requirePlatformAdmin();
  const lang = await getLang();
  const T = makeT(lang);
  const { code } = await params;
  const { section: raw } = await searchParams;
  if (!(SECTIONS as readonly string[]).includes(raw ?? "")) notFound();
  const section = raw as Section;

  const c = await loadClient(db, { code: decodeURIComponent(code) });
  if (!c) notFound();
  const pending = await db.clientChangeRequest.findFirst({ where: { clientId: c.id, section, status: "PENDING" }, select: { requestedByEmail: true } });
  const label = SECTION_LABEL[section][lang];

  const blocked =
    c.status !== "ACTIVE" && c.status !== "SUSPENDED"
      ? T("Chỉ sửa qua yêu cầu thay đổi khi client đang Hoạt động hoặc Tạm ngưng. Client Nháp sửa bằng \"Hoàn thiện onboarding\".", "Change requests apply to Active or Suspended clients. Drafts are edited via \"Continue onboarding\".")
      : pending
        ? T(`Nhóm "${label}" đã có một yêu cầu chờ duyệt (${pending.requestedByEmail}). Duyệt, từ chối hoặc huỷ yêu cầu đó trước.`, `"${label}" already has a pending request (${pending.requestedByEmail}). Approve, reject or cancel it first.`)
        : null;

  return (
    <>
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] text-muted">
        <Link href="/clients" className="hover:text-primary">{T("Client", "Clients")}</Link>
        <ChevronRight size={14} aria-hidden />
        <Link href={`/clients/${c.code}`} className="hover:text-primary">{c.name}</Link>
        <ChevronRight size={14} aria-hidden />
        <span className="text-ink">{T("Đề xuất thay đổi", "Propose change")}</span>
      </nav>
      <div>
        <h1 className="text-[28px] font-semibold tracking-tight">{T(`Đề xuất thay đổi · ${label}`, `Propose change · ${label}`)}</h1>
        <p className="mt-1 text-muted">
          {T("Thay đổi chưa áp dụng ngay: một Platform Admin khác cần duyệt. Mỗi nhóm chỉ có một yêu cầu chờ duyệt tại một thời điểm.", "Changes are not applied immediately: another Platform Admin must approve. Each group can have one pending request at a time.")}
        </p>
      </div>
      {blocked ? (
        <div className="glass space-y-4 rounded-[var(--radius-card)] p-6">
          <p>{blocked}</p>
          <Link href={`/clients/${c.code}?tab=changes`} className={btn.secondary}>{T("Xem yêu cầu thay đổi", "View change requests")}</Link>
        </div>
      ) : (
        <ChangeForm
          lang={lang} clientCode={c.code} clientName={c.name} section={section} industry={c.industry} currency={c.currency}
          initial={snapshot(c, section)}
          legalEntities={c.legalEntities.map((e) => ({ id: e.id, name: e.name }))}
          tenantFeatures={c.tenant.entitlements.map((e) => e.feature)}
          hasTenantAdmin={c.users.some((u) => u.role === "TENANT_ADMIN")}
        />
      )}
    </>
  );
}
