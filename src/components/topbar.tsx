import { LogOut } from "lucide-react";
import { signOut } from "@/auth";
import { setLang } from "@/app/actions/prefs";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/format";

export function Topbar({
  lang,
  user,
}: {
  lang: Lang;
  user: { name?: string | null; email?: string | null; role: string };
}) {
  const initials = (user.name || user.email || "?")
    .split(/\s+/)
    .map((s) => s[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const roleLabel =
    user.role === "PLATFORM_ADMIN"
      ? lang === "vi" ? "Quản trị nền tảng" : "Platform Admin"
      : lang === "vi" ? "Quản trị tenant" : "Tenant Admin";

  return (
    <header className="flex items-center justify-between gap-4">
      <div className="glass flex h-14 items-center gap-2 rounded-full px-6">
        <span className="h-6 w-6 rounded-lg bg-gradient-to-br from-primary to-accent" aria-hidden />
        <span className="text-[17px] font-bold tracking-tight">
          Loyal<span className="text-primary">Core</span>
        </span>
      </div>

      <div className="flex items-center gap-3">
        <form action={setLang} className="glass flex h-12 items-center gap-1 rounded-full px-1.5">
          {(["en", "vi"] as const).map((l) => (
            <button
              key={l}
              name="lang"
              value={l}
              aria-pressed={lang === l}
              className={cn(
                "h-9 w-9 rounded-full text-[12px] font-semibold uppercase",
                lang === l ? "bg-primary-100 text-primary" : "text-muted hover:text-ink",
              )}
            >
              {l}
            </button>
          ))}
        </form>

        <div className="glass flex h-12 items-center gap-3 rounded-full pl-1.5 pr-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-primary-100 text-[12px] font-semibold text-primary">
            {initials}
          </span>
          <div className="leading-tight">
            <div className="text-[13px] font-medium">{user.name}</div>
            <div className="text-[11px] text-muted">{roleLabel}</div>
          </div>
          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/login" });
            }}
          >
            <button
              className="grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-primary-50 hover:text-ink"
              aria-label={lang === "vi" ? "Đăng xuất" : "Sign out"}
              title={lang === "vi" ? "Đăng xuất" : "Sign out"}
            >
              <LogOut size={16} />
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
