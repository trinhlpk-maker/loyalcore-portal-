import type { SubscriptionStatus, TenantStatus } from "@prisma/client";
import type { Tone } from "@/components/ui";
import type { Lang } from "./i18n";

export const TENANT_STATUS: Record<TenantStatus, { tone: Tone; vi: string; en: string }> = {
  TRIAL: { tone: "info", vi: "Dùng thử", en: "Trial" },
  ACTIVE: { tone: "success", vi: "Hoạt động", en: "Active" },
  SUSPENDED: { tone: "danger", vi: "Tạm ngưng", en: "Suspended" },
  TERMINATED: { tone: "neutral", vi: "Đã chấm dứt", en: "Terminated" },
};

export const SUB_STATUS: Record<SubscriptionStatus, Tone> = {
  TRIALING: "info",
  ACTIVE: "success",
  PAST_DUE: "danger",
  CANCELED: "neutral",
};

export function tenantStatusLabel(s: TenantStatus, lang: Lang) {
  return TENANT_STATUS[s][lang];
}
