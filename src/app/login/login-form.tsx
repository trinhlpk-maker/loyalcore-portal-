"use client";

import { useActionState } from "react";
import { login } from "./actions";
import { Field, btn, input } from "@/components/ui";
import type { Lang } from "@/lib/i18n";

export function LoginForm({ lang }: { lang: Lang }) {
  const T = (vi: string, en: string) => (lang === "vi" ? vi : en);
  const [state, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="mt-6 space-y-4">
      <Field label="Email" htmlFor="email">
        <input id="email" name="email" type="email" autoComplete="username" required defaultValue={state?.email} key={state?.email} className={input} />
      </Field>
      <Field label={T("Mật khẩu", "Password")} htmlFor="password">
        <input id="password" name="password" type="password" autoComplete="current-password" required className={input} />
      </Field>
      {state?.error && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-[13px] text-red-700" role="alert">
          {T("Email hoặc mật khẩu không đúng.", "Incorrect email or password.")}
        </p>
      )}
      <button className={btn.primary + " w-full"} disabled={pending}>
        {pending ? T("Đang đăng nhập…", "Signing in…") : T("Đăng nhập", "Sign in")}
      </button>
    </form>
  );
}
