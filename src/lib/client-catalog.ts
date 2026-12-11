// Danh mục cho Client Management — nguồn: prototype LoyalCore v3 (client-management-v3, Onboard client)
import type { FeatureCode } from "./catalog";

type L = { vi: string; en: string };

export const INDUSTRIES = ["BANKING", "AIRLINE", "RETAIL", "FNB", "INSURANCE", "FINTECH", "OTHER"] as const;
export type IndustryCode = (typeof INDUSTRIES)[number];
export const INDUSTRY_LABEL: Record<IndustryCode, L> = {
  BANKING: { vi: "Ngân hàng", en: "Banking" },
  AIRLINE: { vi: "Hàng không", en: "Airline" },
  RETAIL: { vi: "Bán lẻ", en: "Retail" },
  FNB: { vi: "Ăn uống (F&B)", en: "Food & Beverage" },
  INSURANCE: { vi: "Bảo hiểm", en: "Insurance" },
  FINTECH: { vi: "Fintech / Tài chính", en: "Fintech / Finance" },
  OTHER: { vi: "Khác", en: "Other" },
};

export const MARKETS: [string, L][] = [
  ["VN", { vi: "Việt Nam", en: "Vietnam" }],
  ["SG", { vi: "Singapore", en: "Singapore" }],
  ["TH", { vi: "Thái Lan", en: "Thailand" }],
  ["ID", { vi: "Indonesia", en: "Indonesia" }],
  ["MY", { vi: "Malaysia", en: "Malaysia" }],
];
export const CLIENT_LOCALES = ["vi-VN", "en-US"] as const;

/** Chọn thị trường → tự gợi ý ngôn ngữ: Việt Nam → vi-VN, quốc gia khác → en-US (giống prototype). */
export function localesForMarkets(markets: string[]): string[] {
  const out: string[] = [];
  if (markets.includes("VN")) out.push("vi-VN");
  if (markets.some((m) => m !== "VN")) out.push("en-US");
  return out;
}

// Vai trò nghiệp vụ (business roles) — mặc định theo loại hình
export const BUSINESS_ROLES = [
  "CARD_ISSUER", "CARD_NETWORK", "PROGRAM_OWNER", "CAMPAIGN_OWNER", "BUDGET_OWNER",
  "REWARD_FUNDER", "OFFER_PUBLISHER", "OFFER_CONSUMER", "OFFER_DISTRIBUTOR",
] as const;
export const ROLES_BY_INDUSTRY: Record<IndustryCode, string[]> = {
  BANKING: ["CARD_ISSUER", "CAMPAIGN_OWNER", "BUDGET_OWNER", "OFFER_PUBLISHER", "OFFER_CONSUMER"],
  AIRLINE: ["PROGRAM_OWNER", "CAMPAIGN_OWNER", "OFFER_CONSUMER"],
  RETAIL: ["OFFER_PUBLISHER", "OFFER_CONSUMER"],
  FNB: ["OFFER_PUBLISHER", "OFFER_CONSUMER"],
  INSURANCE: ["OFFER_CONSUMER", "CAMPAIGN_OWNER"],
  FINTECH: ["OFFER_PUBLISHER", "OFFER_CONSUMER"],
  OTHER: ["OFFER_CONSUMER"],
};

// Nhóm năng lực cấp cho client — chỉ cấp được năng lực tenant đang có (CO_FUNDING không cấp ở đây)
export const CAPABILITY_GROUPS: { vi: string; en: string; features: FeatureCode[] }[] = [
  { vi: "Chiến dịch tích điểm", en: "Earn Campaigns", features: ["CAMPAIGN_BUILDER", "ADVANCED_ELIGIBILITY", "AB_TESTING"] },
  { vi: "Đổi quà", en: "Burn / Redemption", features: ["REDEMPTION"] },
  { vi: "Phân phối quà", en: "Reward Distribution", features: ["REWARD_MGMT"] },
  { vi: "Quản lý offer", en: "Offer Management", features: ["OFFER_HUB"] },
  { vi: "Trải nghiệm white-label", en: "White-label Experience", features: ["WHITE_LABEL", "CUSTOM_DOMAIN"] },
  { vi: "Phân tích", en: "Analytics", features: ["ANALYTICS_PRO"] },
  { vi: "Vận hành ngân sách", en: "Finance / Budget Operations", features: ["BUDGET_MGMT"] },
  { vi: "Tích hợp", en: "Integrations", features: ["API_ACCESS"] },
];
export const GRANTABLE_FEATURES = CAPABILITY_GROUPS.flatMap((g) => g.features);

// Mô hình vận hành — MVP chỉ mở Client Self-Service
export const OPERATING_MODELS: { code: "CLIENT_SELF" | "TENANT_MANAGED" | "HYBRID"; title: string; vi: string; en: string; mvp: boolean }[] = [
  { code: "TENANT_MANAGED", title: "Tenant Managed", vi: "Tenant cung cấp và quản lý tài nguyên", en: "Tenant provides and manages resources", mvp: false },
  { code: "CLIENT_SELF", title: "Client Self-Service", vi: "Tổ chức tự vận hành", en: "Client operates on its own", mvp: true },
  { code: "HYBRID", title: "Hybrid", vi: "Tenant chia sẻ, tổ chức cũng tự quản lý phần của mình", en: "Tenant shares, client also manages its own", mvp: false },
];

export const PERMISSIONS: [string, string][] = [
  ["shared", "Can Use Tenant Connection"],
  ["own", "Can Manage Own Connection"],
  ["browse", "Browse Granted Rewards"],
  ["coll", "Can Manage Reward Catalog (collections)"],
  ["camp", "Can Create Campaign"],
  ["budget", "Can Manage Budget Allocation"],
  ["users", "Can Manage Client Users"],
  ["channel", "Can Manage Channel (Web / ZMA / API)"],
  ["analytics", "Can View Analytics"],
  ["wl", "Can Manage White Label (entitlement)"],
  ["behalf", "Tenant may operate on behalf"],
];
export const PERMISSION_PRESET: Record<string, Record<string, boolean>> = {
  TENANT_MANAGED: { shared: true, browse: true, camp: true, analytics: true, behalf: true },
  CLIENT_SELF: { own: true, browse: true, coll: true, camp: true, budget: true, users: true, channel: true, analytics: true, wl: true },
  HYBRID: { shared: true, own: true, browse: true, coll: true, camp: true, budget: true, users: true, channel: true, analytics: true, behalf: true },
};

export const CONTRACT_TYPES = ["MASTER_SERVICE_AGREEMENT", "ORDER_FORM", "REWARD", "CO_FUNDING"] as const;

export const CLIENT_ENUM_LABEL: Record<string, L> = {
  DRAFT: { vi: "Nháp", en: "Draft" },
  PENDING_APPROVAL: { vi: "Chờ duyệt", en: "Pending approval" },
  ACTIVE: { vi: "Hoạt động", en: "Active" },
  SUSPENDED: { vi: "Tạm ngưng", en: "Suspended" },
  INACTIVE: { vi: "Ngừng hoạt động", en: "Inactive" },
  CLIENT_SELF: { vi: "Client Self-Service", en: "Client Self-Service" },
  TENANT_MANAGED: { vi: "Tenant Managed", en: "Tenant Managed" },
  HYBRID: { vi: "Hybrid", en: "Hybrid" },
  INHERIT: { vi: "Kế thừa tenant", en: "Inherit from tenant" },
  REQUIRED: { vi: "Bắt buộc duyệt", en: "Approval required" },
  NONE: { vi: "Không cần duyệt", en: "No approval" },
  PREPAID: { vi: "Trả trước (Prepaid)", en: "Prepaid" },
  POSTPAID: { vi: "Trả sau (Postpaid)", en: "Postpaid" },
  PER_FUNDING: { vi: "Mỗi lần nạp ví", en: "Each funding request" },
  MONTHLY: { vi: "Đối soát cuối tháng", en: "Month-end reconciliation" },
  QUARTERLY: { vi: "Đối soát cuối quý", en: "Quarter-end" },
  PLATFORM_TENANT: { vi: "Theo chính sách nền tảng / tenant", en: "Platform / tenant policy" },
  CLIENT_CUSTOM: { vi: "Chính sách riêng của tổ chức", en: "Client custom policy" },
  HARD_BLOCK: { vi: "Chặn cứng", en: "Hard block" },
  SOFT_WARN: { vi: "Cảnh báo, vẫn cho chi", en: "Soft warning" },
  APPROVAL: { vi: "Cần duyệt khi vượt", en: "Approval required" },
  MASTER_SERVICE_AGREEMENT: { vi: "Hợp đồng khung (MSA)", en: "Master service agreement" },
  ORDER_FORM: { vi: "Đơn đặt hàng (Order form)", en: "Order form" },
  REWARD: { vi: "Hợp đồng cung ứng quà", en: "Reward supply" },
  CO_FUNDING: { vi: "Hợp đồng đồng tài trợ", en: "Co-funding" },
  PRIMARY: { vi: "Liên hệ chính", en: "Primary contact" },
  FINANCE: { vi: "Liên hệ tài chính", en: "Finance contact" },
  TECHNICAL: { vi: "Liên hệ kỹ thuật", en: "Technical contact" },
  SETTLEMENT: { vi: "Liên hệ quyết toán", en: "Settlement contact" },
};

export function clientLabel(v: string | null | undefined, lang: "vi" | "en") {
  if (!v) return "—";
  return CLIENT_ENUM_LABEL[v]?.[lang] ?? v;
}

/** Mã client từ tên: "Techcombank Benefits" → CLIENT_TECHCOMBANK_BENEFITS */
export function clientCodeFromName(name: string) {
  if (!name.trim()) return "";
  return (
    "CLIENT_" +
    name.toUpperCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/Đ/g, "D")
      .replace(/[^A-Z0-9]+/g, "_").replace(/^_|_$/g, "")
  );
}

/** BIN 6–8 số, hoặc dải "455677-455679" */
export const BIN_RE = /^\d{6,8}(-\d{6,8})?$/;
export function parseBins(s: string) {
  return s.split(/[\s,;]+/).filter(Boolean);
}

// Mức sẵn sàng (readiness) — các mục cần có trước khi kích hoạt
export type ReadinessInput = {
  industry: string | null;
  markets: string[];
  legalEntities: number;
  contracts: number;
  hasFinance: boolean;
  admins: number;
  primaryContact: boolean;
};
export function readiness(c: ReadinessInput) {
  const items: { key: string; vi: string; en: string; ok: boolean }[] = [
    { key: "profile", vi: "Hồ sơ tổ chức", en: "Client profile", ok: !!c.industry && c.markets.length > 0 },
    { key: "legal", vi: "Pháp nhân", en: "Legal entity", ok: c.legalEntities > 0 },
    { key: "contract", vi: "Hợp đồng", en: "Contract", ok: c.contracts > 0 },
    { key: "finance", vi: "Hồ sơ tài chính", en: "Finance profile", ok: c.hasFinance },
    { key: "admin", vi: "Client Admin", en: "Client Admin", ok: c.admins > 0 },
    { key: "contact", vi: "Liên hệ chính", en: "Primary contact", ok: c.primaryContact },
  ];
  const done = items.filter((i) => i.ok).length;
  return { items, pct: Math.round((done / items.length) * 100), blockers: items.length - done };
}
