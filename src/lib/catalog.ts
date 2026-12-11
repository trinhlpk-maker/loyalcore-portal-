// Danh mục gói & năng lực — nguồn: prototype LoyalCore v3 (proto-data.js, ds-thu-tao-tenant.js)
// Dùng chung cho seed, wizard tạo tenant và validation phía server.

export type PlanCode = "ESSENTIAL" | "PROFESSIONAL" | "ENTERPRISE" | "CUSTOM";

export const PLANS: {
  code: PlanCode;
  name: string;
  tagline: string;
  taglineVi: string;
  priceUsd: number | null;
  defaultSeat: number;
}[] = [
  { code: "ESSENTIAL", name: "Essential", tagline: "Launch loyalty basics", taglineVi: "Khởi động loyalty cơ bản", priceUsd: 1200, defaultSeat: 10 },
  { code: "PROFESSIONAL", name: "Professional", tagline: "Scale campaigns & offers", taglineVi: "Mở rộng chiến dịch & offer", priceUsd: 4500, defaultSeat: 25 },
  { code: "ENTERPRISE", name: "Enterprise", tagline: "White-label & co-funding", taglineVi: "White-label & đồng tài trợ", priceUsd: 12000, defaultSeat: 50 },
  { code: "CUSTOM", name: "Custom", tagline: "Negotiated capability set", taglineVi: "Bộ năng lực theo thoả thuận", priceUsd: null, defaultSeat: 50 },
];

export type FeatureCode =
  | "CAMPAIGN_BUILDER" | "ADVANCED_ELIGIBILITY" | "AB_TESTING" | "CO_FUNDING"
  | "OFFER_HUB" | "BUDGET_MGMT" | "REWARD_MGMT" | "WHITE_LABEL" | "CUSTOM_DOMAIN"
  | "ANALYTICS_PRO" | "API_ACCESS" | "REDEMPTION" | "DATA_PLATFORM" | "EVENT_STREAM"
  | "DECISION_PLATFORM" | "CUSTOMER_VALUE";

export const FEATURES: {
  feature: FeatureCode;
  module: string;
  vi: string;
  en: string;
  limitLabel?: string;
  defaultLimit?: number;
}[] = [
  { feature: "CAMPAIGN_BUILDER", module: "CAMPAIGN", vi: "Trình dựng chiến dịch", en: "Campaign Builder", limitLabel: "active campaigns", defaultLimit: 50 },
  { feature: "ADVANCED_ELIGIBILITY", module: "CAMPAIGN", vi: "Điều kiện nâng cao", en: "Advanced eligibility" },
  { feature: "AB_TESTING", module: "CAMPAIGN", vi: "Thử nghiệm A/B", en: "A/B testing" },
  { feature: "CO_FUNDING", module: "CAMPAIGN", vi: "Đồng tài trợ", en: "Co-funding" },
  { feature: "OFFER_HUB", module: "OFFER", vi: "Offer Hub", en: "Offer Hub", limitLabel: "live offers", defaultLimit: 5000 },
  { feature: "BUDGET_MGMT", module: "BUDGET", vi: "Quản lý ngân sách", en: "Budget management" },
  { feature: "REWARD_MGMT", module: "REWARD", vi: "Quản lý quà", en: "Reward management" },
  { feature: "WHITE_LABEL", module: "WHITE_LABEL", vi: "Site white-label", en: "White-label sites", limitLabel: "sites", defaultLimit: 3 },
  { feature: "CUSTOM_DOMAIN", module: "WHITE_LABEL", vi: "Tên miền riêng", en: "Custom domain" },
  { feature: "ANALYTICS_PRO", module: "ANALYTICS", vi: "Phân tích nâng cao", en: "Advanced analytics" },
  { feature: "API_ACCESS", module: "PLATFORM", vi: "Truy cập API", en: "API access", limitLabel: "calls/mo", defaultLimit: 5_000_000 },
  { feature: "REDEMPTION", module: "PLATFORM", vi: "Đổi quà", en: "Redemption", limitLabel: "/mo", defaultLimit: 1_000_000 },
  { feature: "DATA_PLATFORM", module: "DATA", vi: "Nền tảng dữ liệu", en: "Data Platform" },
  { feature: "EVENT_STREAM", module: "DATA", vi: "Luồng sự kiện", en: "Event stream" },
  { feature: "DECISION_PLATFORM", module: "DECISION", vi: "Nền tảng quyết định", en: "Decision Platform" },
  { feature: "CUSTOMER_VALUE", module: "VALUE", vi: "Giá trị khách hàng", en: "Customer Value" },
];

export const MODULE_LABELS: Record<string, { vi: string; en: string }> = {
  CAMPAIGN: { vi: "Chiến dịch", en: "Campaigns" },
  OFFER: { vi: "Offer", en: "Offers" },
  BUDGET: { vi: "Ngân sách", en: "Budgets" },
  REWARD: { vi: "Quà tặng", en: "Rewards" },
  WHITE_LABEL: { vi: "Trải nghiệm", en: "Experience" },
  ANALYTICS: { vi: "Phân tích", en: "Analytics" },
  PLATFORM: { vi: "Nền tảng", en: "Platform" },
  DATA: { vi: "Dữ liệu", en: "Data" },
  DECISION: { vi: "Quyết định", en: "Decisioning" },
  VALUE: { vi: "Giá trị KH", en: "Customer value" },
};

// Năng lực bật mặc định theo gói — y như applyPlan() của prototype
export function planDefaultFeatures(plan: PlanCode): FeatureCode[] {
  switch (plan) {
    case "ESSENTIAL":
      return ["CAMPAIGN_BUILDER", "OFFER_HUB", "BUDGET_MGMT", "API_ACCESS", "REDEMPTION"];
    case "PROFESSIONAL":
      return ["CAMPAIGN_BUILDER", "ADVANCED_ELIGIBILITY", "AB_TESTING", "OFFER_HUB", "BUDGET_MGMT", "REWARD_MGMT", "API_ACCESS", "REDEMPTION"];
    case "ENTERPRISE":
      return FEATURES.map((f) => f.feature).filter((f) => f !== "CO_FUNDING");
    case "CUSTOM":
      return [];
  }
}

export const REGIONS = ["Asia / Ho Chi Minh", "Asia / Singapore", "Asia / Bangkok"] as const;
export const CURRENCIES = ["VND", "USD", "SGD"] as const;

export const TRIAL_DAYS = 30;

// Sinh mã tenant từ tên: "Ngân hàng Á Châu" → TENANT_NGAN_HANG_A_CHAU
export function codeFromName(name: string): string {
  if (!name.trim()) return "";
  return (
    "TENANT_" +
    name
      .toUpperCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/Đ/g, "D")
      .replace(/[^A-Z0-9]+/g, "_")
      .replace(/^_|_$/g, "")
  );
}
