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
        <div className="mb-6 flex justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/loyalcore.svg" alt="LoyalCore" width={180} height={54} className="h-11 w-auto" />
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
