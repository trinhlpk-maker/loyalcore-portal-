import Link from "next/link";
import { notFound } from "next/navigation";
import { Construction } from "lucide-react";
import { NAV } from "@/components/nav";
import { getLang, makeT } from "@/lib/i18n";
import { Card, btn } from "@/components/ui";

// Module có trong menu nhưng chưa build — hiển thị trang "đang phát triển" thay vì lỗi
export default async function ComingSoon({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const href = "/" + slug.join("/");
  const item = NAV.flatMap((g) => g.items).find((i) => i.href === href);
  if (!item) notFound();
  const lang = await getLang();
  const T = makeT(lang);
  return (
    <Card>
      <div className="flex flex-col items-center gap-3 py-16 text-center">
        <Construction size={40} className="text-primary" aria-hidden />
        <h1 className="text-[22px] font-semibold">{lang === "vi" ? item.vi : item.en}</h1>
        <p className="max-w-md text-muted">
          {T("Module này nằm trong lộ trình Phase 2 và chưa được triển khai.", "This module is on the Phase 2 roadmap and not built yet.")}
        </p>
        <Link href="/tenants" className={btn.secondary}>{T("Về Tenant", "Go to Tenants")}</Link>
      </div>
    </Card>
  );
}
