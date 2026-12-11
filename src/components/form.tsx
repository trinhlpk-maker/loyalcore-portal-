// Thành phần form dùng chung (wizard onboard, form yêu cầu thay đổi).
// Khai báo ở module riêng, ngoài component cha, để không bị tạo lại mỗi lần render (giữ focus khi gõ).
import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { Field, input } from "@/components/ui";
import { cn } from "@/lib/format";

export const toggle = (xs: string[], v: string) => (xs.includes(v) ? xs.filter((x) => x !== v) : [...xs, v]);

export function Sel({ id, label, value, options, onChange, required, err, hint }: {
  id: string; label: string; value: string; options: [string, string][]; onChange: (v: string) => void;
  required?: boolean; err?: string; hint?: string;
}) {
  return (
    <Field label={label} htmlFor={id} required={required} error={err} hint={hint}>
      <select id={id} className={input} value={value} aria-invalid={!!err} onChange={(e) => onChange(e.target.value)}>
        {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
    </Field>
  );
}

export function Section({ title, desc }: { title: string; desc?: string }) {
  return (
    <div className="border-t border-line pt-5 first:border-t-0 first:pt-0 md:col-span-2">
      <h3 className="text-[15px] font-semibold">{title}</h3>
      {desc && <p className="text-[12.5px] text-muted">{desc}</p>}
    </div>
  );
}

export function Chip({ on, onClick, children, disabled }: { on: boolean; onClick: () => void; children: ReactNode; disabled?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] disabled:cursor-not-allowed disabled:opacity-50",
        on ? "border-primary bg-primary-50 font-medium text-primary" : "border-line bg-white text-ink hover:bg-primary-50",
      )}
    >
      {on && <Check size={13} aria-hidden />}
      {children}
    </button>
  );
}

export function Toggle({ id, label, desc, checked, onChange }: { id: string; label: string; desc?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-white p-3.5">
      <input id={id} type="checkbox" className="mt-0.5 h-4 w-4 accent-[var(--color-primary)]" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>
        <span className="block text-[13.5px] font-medium">{label}</span>
        {desc && <span className="block text-[12px] text-muted">{desc}</span>}
      </span>
    </label>
  );
}

