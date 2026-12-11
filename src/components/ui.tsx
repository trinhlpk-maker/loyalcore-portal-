import type { ReactNode } from "react";
import { cn } from "@/lib/format";

export function PageHero({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <section className="hero relative overflow-hidden rounded-[var(--radius-card)] px-9 py-8 text-white">
      <div className="relative flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[40px] font-semibold leading-tight tracking-tight">{title}</h1>
          {subtitle && <p className="mt-1 max-w-2xl text-[14px] text-white/80">{subtitle}</p>}
        </div>
        {action}
      </div>
    </section>
  );
}

export function Card({ title, action, children, className }: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn("glass rounded-[var(--radius-card)] p-6", className)}>
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && <h2 className="text-[17px] font-semibold">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

const TONES = {
  success: "border-green-200 bg-green-50 text-green-700",
  info: "border-blue-200 bg-blue-50 text-blue-700",
  warning: "border-amber-200 bg-amber-50 text-amber-700",
  danger: "border-red-200 bg-red-50 text-red-700",
  neutral: "border-line bg-white text-muted",
  primary: "border-primary-200 bg-primary-50 text-primary",
} as const;
export type Tone = keyof typeof TONES;

export function Badge({ tone = "neutral", children, dot = true }: { tone?: Tone; children: ReactNode; dot?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[12px] font-medium whitespace-nowrap", TONES[tone])}>
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />}
      {children}
    </span>
  );
}

export const btn = {
  primary:
    "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 h-10 text-[14px] font-medium text-white hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed",
  secondary:
    "inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white px-5 h-10 text-[14px] font-medium text-ink hover:bg-primary-50 disabled:opacity-50",
  ghost: "inline-flex items-center justify-center gap-2 rounded-full px-4 h-9 text-[13px] font-medium text-ink hover:bg-primary-50",
  danger:
    "inline-flex items-center justify-center gap-2 rounded-full border border-red-200 bg-white px-4 h-9 text-[13px] font-medium text-red-700 hover:bg-red-50",
  white: "inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 h-11 text-[14px] font-medium text-primary hover:bg-primary-50",
};

export const select =
  "h-10 rounded-full border border-line bg-white px-4 text-[14px] outline-none focus:border-primary focus:ring-2 focus:ring-primary/15";

export const input =
  "h-10 w-full rounded-xl border border-line bg-white px-3.5 text-[14px] outline-none placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/15 aria-[invalid=true]:border-red-400";

export function Field({ label, hint, error, required, htmlFor, children }: { label: string; hint?: string; error?: string; required?: boolean; htmlFor?: string; children: ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={htmlFor} className="block text-[13px] font-medium">
        {label} {required && <span className="text-red-600" aria-hidden>*</span>}
      </label>
      {children}
      {error ? (
        <p className="text-[12px] text-red-600" role="alert">{error}</p>
      ) : hint ? (
        <p className="text-[12px] text-muted">{hint}</p>
      ) : null}
    </div>
  );
}
