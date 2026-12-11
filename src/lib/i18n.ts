import { cookies } from "next/headers";

export type Lang = "vi" | "en";

export async function getLang(): Promise<Lang> {
  const c = await cookies();
  return c.get("lang")?.value === "en" ? "en" : "vi";
}

/** T(vi, en) — chọn chuỗi theo ngôn ngữ hiện tại (mặc định tiếng Việt). */
export function makeT(lang: Lang) {
  return (vi: string, en: string) => (lang === "vi" ? vi : en);
}
