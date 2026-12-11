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

// ── Danh tính, mô hình vận hành, đăng ký gói (theo luồng tạo tenant v3) ─────────

export const ORG_TYPES = ["SME", "ENTERPRISE", "FINANCIAL_INSTITUTION", "AGGREGATOR", "OTHER"] as const;
export const ORG_TYPE_LABEL: Record<(typeof ORG_TYPES)[number], { vi: string; en: string }> = {
  SME: { vi: "SME", en: "SME" },
  ENTERPRISE: { vi: "Doanh nghiệp lớn", en: "Enterprise" },
  FINANCIAL_INSTITUTION: { vi: "Tổ chức tài chính", en: "Financial institution" },
  AGGREGATOR: { vi: "Aggregator", en: "Aggregator" },
  OTHER: { vi: "Khác", en: "Other" },
};

export const DATA_REGIONS = ["VN_HCM", "AP_SOUTHEAST_1"] as const;
export const DATA_REGION_LABEL: Record<(typeof DATA_REGIONS)[number], { vi: string; en: string }> = {
  VN_HCM: { vi: "VN-HCM (lưu trữ trong nước)", en: "VN-HCM (in-country)" },
  AP_SOUTHEAST_1: { vi: "AP-SOUTHEAST-1 (Singapore)", en: "AP-SOUTHEAST-1 (Singapore)" },
};

export const TIMEZONES: [string, string][] = [
  ["Asia/Ho_Chi_Minh", "Hanoi / GMT+7"],
  ["Asia/Bangkok", "Bangkok / GMT+7"],
  ["Asia/Jakarta", "Jakarta / GMT+7"],
  ["Asia/Singapore", "Singapore / GMT+8"],
  ["Asia/Kuala_Lumpur", "Kuala Lumpur / GMT+8"],
  ["Asia/Manila", "Manila / GMT+8"],
  ["Asia/Hong_Kong", "Hong Kong / GMT+8"],
  ["Asia/Tokyo", "Tokyo / GMT+9"],
  ["Asia/Seoul", "Seoul / GMT+9"],
];

export const LOCALES: [string, string][] = [
  ["vi-VN", "vi-VN · Tiếng Việt"],
  ["en-US", "en-US · English (US)"],
  ["en-GB", "en-GB · English (UK)"],
  ["th-TH", "th-TH · ไทย"],
  ["id-ID", "id-ID · Bahasa Indonesia"],
  ["ms-MY", "ms-MY · Bahasa Melayu"],
];

export const STRUCTURE_MODES = ["SINGLE_CLIENT", "MULTI_CLIENT"] as const;
export const ADMIN_MODES = ["PARTNER_MANAGED", "URBOX_MANAGED"] as const;
export const CLIENT_POLICIES = ["AUTO_CREATE_DEFAULT_CLIENT", "MANUAL_CLIENT_CREATION"] as const;
export const SUBSCRIPTION_TYPES = ["PAID", "TRIAL", "INTERNAL"] as const;
export const RENEWAL_POLICIES = ["AUTO_RENEW", "MANUAL_RENEW", "CONVERT_OR_EXPIRE"] as const;
export const BILLING_CYCLES = ["MONTHLY", "QUARTERLY", "ANNUAL"] as const;
export const DELEGATION_SCOPES = ["ADMINISTER", "READ_ONLY"] as const;

export const ENUM_LABEL: Record<string, { vi: string; en: string }> = {
  SINGLE_CLIENT: { vi: "Một tổ chức", en: "Single client" },
  MULTI_CLIENT: { vi: "Nhiều tổ chức", en: "Multiple clients" },
  PARTNER_MANAGED: { vi: "Partner-managed", en: "Partner-managed" },
  URBOX_MANAGED: { vi: "LoyalCore-managed", en: "LoyalCore-managed" },
  AUTO_CREATE_DEFAULT_CLIENT: { vi: "Tự tạo tổ chức mặc định", en: "Auto-create client" },
  MANUAL_CLIENT_CREATION: { vi: "Tạo tổ chức thủ công", en: "Manual client creation" },
  PAID: { vi: "Trả phí", en: "Paid" },
  TRIAL: { vi: "Dùng thử", en: "Trial" },
  INTERNAL: { vi: "Nội bộ", en: "Internal" },
  AUTO_RENEW: { vi: "Tự gia hạn", en: "Auto-renew" },
  MANUAL_RENEW: { vi: "Gia hạn thủ công", en: "Manual renew" },
  CONVERT_OR_EXPIRE: { vi: "Chuyển đổi hoặc hết hạn", en: "Convert or expire" },
  MONTHLY: { vi: "Hằng tháng", en: "Monthly" },
  QUARTERLY: { vi: "Hằng quý", en: "Quarterly" },
  ANNUAL: { vi: "Hằng năm", en: "Annual" },
  ADMINISTER: { vi: "Quản trị", en: "Administer" },
  READ_ONLY: { vi: "Chỉ xem", en: "Read only" },
};

export function enumLabel(v: string | null | undefined, lang: "vi" | "en") {
  if (!v) return "—";
  return ENUM_LABEL[v]?.[lang] ?? v;
}

export const DELEGATE_DAYS_DEFAULT = 90;
