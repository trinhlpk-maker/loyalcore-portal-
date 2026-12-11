import { fieldLabel, type DiffRow } from "@/lib/client-change";
import { cn } from "@/lib/format";
import type { Lang } from "@/lib/i18n";

/** Bảng so sánh trước → sau của một yêu cầu thay đổi. */
export function DiffTable({ rows, lang }: { rows: DiffRow[]; lang: Lang }) {
  const T = (vi: string, en: string) => (lang === "vi" ? vi : en);
  if (!rows.length) return <p className="text-[13px] text-muted">{T("Không có khác biệt.", "No differences.")}</p>;
  return (
    <ul className="space-y-2 text-[13px]">
      {rows.map((r, i) => (
        <li key={i} className={cn("rounded-xl border px-3 py-2", r.kind === "added" ? "border-green-200 bg-green-50/60" : r.kind === "removed" ? "border-red-200 bg-red-50/60" : "border-line bg-white")}>
          <div className="text-[12px] text-muted">
            {r.kind === "added" ? T("Thêm", "Add") : r.kind === "removed" ? T("Gỡ", "Remove") : T("Sửa", "Change")}
            {r.item ? ` · ${r.item}` : ""}{r.field ? ` · ${fieldLabel(r.field, lang)}` : ""}
          </div>
          {r.kind === "changed" ? (
            <div className="mt-0.5 flex flex-wrap items-baseline gap-x-2">
              <span className="text-red-700 line-through decoration-red-300">{r.before}</span>
              <span className="text-muted" aria-hidden>→</span>
              <span className="font-medium text-green-800">{r.after}</span>
            </div>
          ) : (
            <div className="mt-0.5 break-words font-medium">{r.kind === "added" ? r.after : r.before}</div>
          )}
        </li>
      ))}
    </ul>
  );
}
