import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import { db } from "@/lib/db";
import { getLang, makeT } from "@/lib/i18n";
import { requirePlatformAdmin } from "@/lib/session";
import { FEATURES, PLANS, planDefaultFeatures } from "@/lib/catalog";
import { fmtUsd } from "@/lib/format";
import { Card, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Plans & Catalog" };

export default async function PlansPage() {
  await requirePlatformAdmin();
  const lang = await getLang();
  const T = makeT(lang);
  const counts = await db.tenant.groupBy({ by: ["planCode"], _count: true });
  const n = (c: string) => counts.find((x) => x.planCode === c)?._count ?? 0;

  return (
    <>
      <PageHero title={T("Gói & Danh mục", "Plans & Catalog")} subtitle={T("Gói quyết định năng lực và hạn mức mặc định khi tạo tenant.", "Plans set default capabilities and limits when a tenant is created.")} />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {PLANS.map((p) => (
          <Card key={p.code}>
            <div className="text-[17px] font-semibold">{p.name}</div>
            <div className="text-[13px] text-muted">{lang === "vi" ? p.taglineVi : p.tagline}</div>
            <div className="mt-3 text-[22px] font-semibold text-primary">
              {p.priceUsd == null ? T("Theo thoả thuận", "Bespoke") : fmtUsd(p.priceUsd) + T("/tháng", "/mo")}
            </div>
            <div className="mt-2 text-[12.5px] text-muted">
              {n(p.code)} tenant · {p.defaultSeat} {T("ghế mặc định", "default seats")}
            </div>
          </Card>
        ))}
      </div>
      <Card title={T("Ma trận năng lực mặc định", "Default capability matrix")}>
        <div className="overflow-x-auto rounded-2xl border border-line bg-white/70">
          <table className="w-full text-left text-[13.5px]">
            <thead className="text-[12.5px] text-muted">
              <tr className="border-b border-line">
                <th className="px-4 py-3 font-medium">{T("Năng lực", "Capability")}</th>
                {PLANS.map((p) => <th key={p.code} className="px-4 py-3 text-center font-medium">{p.name}</th>)}
              </tr>
            </thead>
            <tbody>
              {FEATURES.map((d) => (
                <tr key={d.feature} className="border-b border-line/70 last:border-0">
                  <td className="px-4 py-2.5">{lang === "vi" ? d.vi : d.en}</td>
                  {PLANS.map((p) => (
                    <td key={p.code} className="px-4 py-2.5 text-center">
                      {planDefaultFeatures(p.code).includes(d.feature) ? (
                        <Check size={16} className="inline text-primary" aria-label={T("Có", "Included")} />
                      ) : (
                        <Minus size={16} className="inline text-line" aria-label={T("Không", "Not included")} />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[12.5px] text-muted">{T("Gói Custom: không bật sẵn — cấu hình theo hợp đồng.", "Custom plan: nothing on by default — configured per contract.")}</p>
      </Card>
    </>
  );
}
