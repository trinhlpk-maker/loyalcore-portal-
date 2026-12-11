"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Map, Gauge, Building2, Users, Layers, Receipt, Handshake, Gift, Wallet,
  Plug, Database, BarChart3, Activity, Scale, type LucideIcon,
} from "lucide-react";
import { NAV } from "./nav";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/format";

const ICONS: Record<string, LucideIcon> = {
  journey: Map, overview: Gauge, tenants: Building2, clients: Users, plans: Layers, billing: Receipt,
  cofunding: Handshake, rewards: Gift, wallet: Wallet, integration: Plug, customers: Database,
  analytics: BarChart3, operations: Activity, decision: Scale,
};

export function Sidebar({ lang }: { lang: Lang }) {
  const path = usePathname();
  return (
    <nav aria-label="Menu" className="glass rounded-[var(--radius-card)] p-3 text-[13.5px]">
      <div className="px-3 pb-2 pt-1 font-semibold">Menu</div>
      {NAV.map((g) => (
        <div key={g.key} className="border-t border-line/80 py-2 first:border-t-0">
          <div className="px-3 pb-1 pt-1 text-[11px] font-semibold uppercase tracking-wider text-muted">
            {lang === "vi" ? g.vi : g.en}
          </div>
          <ul>
            {g.items.map((it) => {
              const Icon = ICONS[it.key] ?? Gauge;
              const active = path === it.href || path.startsWith(it.href + "/");
              return (
                <li key={it.key}>
                  <Link
                    href={it.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-2.5 rounded-full px-3 py-2 transition-colors",
                      active
                        ? "bg-primary text-white shadow-[0_6px_16px_rgba(132,46,218,0.35)]"
                        : "text-ink hover:bg-primary-50",
                    )}
                  >
                    <Icon size={16} strokeWidth={1.75} aria-hidden />
                    <span className="flex-1">{lang === "vi" ? it.vi : it.en}</span>
                    {!it.ready && !active && (
                      <span className="text-[10px] text-muted">{lang === "vi" ? "Sắp có" : "Soon"}</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
