import type { Metadata } from "next";
import { getLang, makeT } from "@/lib/i18n";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Đăng nhập" };

export default async function LoginPage() {
  const lang = await getLang();
  const T = makeT(lang);
  return (
    <main className="grid min-h-screen place-items-center p-6">
      <div className="w-full max-w-[420px]">
        <div className="mb-6 flex items-center justify-center gap-2">
          <span className="h-8 w-8 rounded-xl bg-gradient-to-br from-primary to-accent" aria-hidden />
          <span className="text-[22px] font-bold tracking-tight">
            Loyal<span className="text-primary">Core</span>
          </span>
        </div>
        <div className="glass rounded-[var(--radius-card)] p-8">
          <h1 className="text-[22px] font-semibold">{T("Đăng nhập", "Sign in")}</h1>
          <p className="mt-1 text-[13.5px] text-muted">{T("Bảng điều khiển nền tảng LoyalCore", "LoyalCore platform console")}</p>
          <LoginForm lang={lang} />
        </div>
        <p className="mt-6 text-center text-[12px] text-muted">© UrBox · LoyalCore Platform</p>
      </div>
    </main>
  );
}
