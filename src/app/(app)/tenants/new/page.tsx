import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { getLang, makeT } from "@/lib/i18n";
import { requirePlatformAdmin } from "@/lib/session";
import { db } from "@/lib/db";
import { CreateTenantWizard } from "./wizard";

export const metadata: Metadata = { title: "New tenant" };

export default async function NewTenantPage() {
  await requirePlatformAdmin();
  const lang = await getLang();
  const T = makeT(lang);
  // Operator LoyalCore có thể nhận uỷ quyền (mô hình LoyalCore-managed)
  const operators = await db.user.findMany({
    where: { role: "PLATFORM_ADMIN", status: "ACTIVE" },
    select: { id: true, name: true, email: true },
    orderBy: { name: "asc" },
  });
  return (
    <>
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] text-muted">
        <Link href="/tenants" className="hover:text-primary">{T("Tenant", "Tenants")}</Link>
        <ChevronRight size={14} aria-hidden />
        <span className="text-ink">{T("Tạo tenant", "New tenant")}</span>
      </nav>
      <div>
        <h1 className="text-[28px] font-semibold tracking-tight">{T("Tạo tenant", "New tenant")}</h1>
        <p className="mt-1 text-muted">
          {T(
            "Cấp một tài khoản SaaS mới: gói, quyền, hạn mức và quản trị viên đầu tiên.",
            "Provision a new SaaS account: plan, entitlements, limits and the first admin.",
          )}
        </p>
      </div>
      <CreateTenantWizard lang={lang} operators={operators} />
    </>
  );
}
