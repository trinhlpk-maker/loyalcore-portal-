import type { Lang } from "./i18n";

export function fmtDate(d: Date | null | undefined, lang: Lang) {
  if (!d) return "—";
  return new Intl.DateTimeFormat(lang === "vi" ? "vi-VN" : "en-GB", {
    day: "2-digit",
    month: lang === "vi" ? "2-digit" : "short",
    year: "numeric",
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(d);
}

/** Chữ viết tắt cho avatar: "Ngân hàng Á Châu" → "NH", "Techcombank" → "TE" */
export function initials(name: string) {
  const w = name.trim().split(/\s+/);
  return (w.length > 1 ? w[0][0] + w[1][0] : name.slice(0, 2)).toUpperCase();
}

export function fmtDateTime(d: Date, lang: Lang) {
  return new Intl.DateTimeFormat(lang === "vi" ? "vi-VN" : "en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(d);
}

export function fmtUsd(n: number) {
  return "$" + n.toLocaleString("en-US");
}

export function fmtNum(n: number | bigint, lang: Lang) {
  return Number(n).toLocaleString(lang === "vi" ? "vi-VN" : "en-US");
}

export function cn(...xs: (string | false | null | undefined)[]) {
  return xs.filter(Boolean).join(" ");
}
