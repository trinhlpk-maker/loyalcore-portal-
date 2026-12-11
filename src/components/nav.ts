// Menu bên của vai LoyalCore Platform Admin — theo prototype v3
export type NavItem = { key: string; vi: string; en: string; href: string; ready?: boolean };
export type NavGroup = { key: string; vi: string; en: string; items: NavItem[] };

export const NAV: NavGroup[] = [
  {
    key: "guide",
    vi: "Hướng dẫn",
    en: "Guide",
    items: [{ key: "journey", vi: "Hành trình E2E", en: "E2E Journey", href: "/journey" }],
  },
  {
    key: "saas",
    vi: "SaaS Control Plane",
    en: "SaaS Control Plane",
    items: [
      { key: "overview", vi: "Control Tower", en: "Control Tower", href: "/control-tower", ready: true },
      { key: "tenants", vi: "Tenant", en: "Tenants", href: "/tenants", ready: true },
      { key: "clients", vi: "Quản lý client", en: "Client Management", href: "/clients", ready: true },
      { key: "plans", vi: "Gói & Danh mục", en: "Plans & Catalog", href: "/plans", ready: true },
      { key: "billing", vi: "SaaS Billing", en: "SaaS Billing", href: "/billing" },
    ],
  },
  {
    key: "benefits",
    vi: "Phúc lợi",
    en: "Benefits",
    items: [
      { key: "cofunding", vi: "Đồng tài trợ", en: "Co-funding", href: "/cofunding" },
      { key: "rewards", vi: "Reward Hub", en: "Reward Hub", href: "/rewards" },
      { key: "wallet", vi: "Ví", en: "Wallet", href: "/wallet" },
    ],
  },
  {
    key: "data",
    vi: "Dữ liệu",
    en: "Data",
    items: [
      { key: "integration", vi: "Integration Hub", en: "Integration Hub", href: "/integration" },
      { key: "customers", vi: "Dữ liệu khách hàng", en: "Customer Data", href: "/customer-data" },
    ],
  },
  {
    key: "ops",
    vi: "Vận hành & Phân tích",
    en: "Operations & Insights",
    items: [
      { key: "analytics", vi: "Phân tích", en: "Analytics", href: "/analytics" },
      { key: "operations", vi: "Vận hành", en: "Operations", href: "/operations" },
      { key: "decision", vi: "Quy tắc & Quyết định", en: "Rules & Decisions", href: "/decisions" },
    ],
  },
];
