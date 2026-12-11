import { z } from "zod";
import { BIN_RE, BUSINESS_ROLES, CLIENT_LOCALES, CONTRACT_TYPES, GRANTABLE_FEATURES, INDUSTRIES, MARKETS, PERMISSIONS, parseBins } from "./client-catalog";
import { CURRENCIES, TIMEZONES } from "./catalog";

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "date");
const opt = (max: number) => z.string().trim().max(max).optional().or(z.literal(""));
const email = z.string().trim().toLowerCase().email("email");

// Quy tắc giống errOf() của prototype (Onboard client)
export const onboardClientSchema = z
  .object({
    tenantCode: z.string().min(1, "tenant"),
    draftCode: z.string().optional(), // đang hoàn thiện client nháp (vd. Default Client tự tạo)

    // 1. Hồ sơ tổ chức
    name: z.string().trim().min(2, "name").max(120),
    code: z.string().trim().toUpperCase().min(3, "code").max(48, "code").regex(/^[A-Z0-9_]+$/, "codeFormat"),
    industry: z.enum(INDUSTRIES, { message: "industry" }),
    markets: z.array(z.enum(MARKETS.map((m) => m[0]) as [string, ...string[]])).min(1, "markets"),
    locales: z.array(z.enum(CLIENT_LOCALES)).min(1, "locales"),
    currency: z.enum(CURRENCIES),
    timezone: z.enum(TIMEZONES.map((t) => t[0]) as [string, ...string[]]),
    productTiers: z.array(z.object({ name: z.string().trim(), bins: z.string().trim() })).max(20).default([]),

    // 2. Pháp lý & hợp đồng
    leName: z.string().trim().min(2, "leName").max(200),
    taxId: z.string().trim().regex(/^[0-9-]{10,14}$/, "taxId"),
    regAddress: z.string().trim().min(5, "regAddress").max(300),
    billingAddress: opt(300),
    contractNumber: z.string().trim().min(3, "contractNumber").max(60),
    contractType: z.enum(CONTRACT_TYPES),
    contractFrom: isoDate,
    contractTo: isoDate.optional().or(z.literal("")),
    contractDoc: opt(200),

    // 3. Hồ sơ tài chính
    billingMode: z.enum(["PREPAID", "POSTPAID"]),
    creditLimit: z.coerce.number().int().min(0).optional(),
    billingCycle: z.enum(["PER_FUNDING", "MONTHLY", "QUARTERLY"]),
    financeFrom: isoDate.optional().or(z.literal("")),

    // 4. Mô hình vận hành (MVP: Client Self-Service)
    operatingModel: z.literal("CLIENT_SELF"),
    permissions: z.partialRecord(z.enum(PERMISSIONS.map((p) => p[0]) as [string, ...string[]]), z.boolean()),
    campaignApproval: z.enum(["INHERIT", "REQUIRED", "NONE"]),

    // 5. Năng lực
    capabilities: z.array(z.enum(GRANTABLE_FEATURES as [string, ...string[]])).default([]),
    businessRoles: z.array(z.enum(BUSINESS_ROLES)).default([]),

    // 6. Ví
    walletName: opt(80),
    spendPolicy: z.enum(["PLATFORM_TENANT", "CLIENT_CUSTOM"]),
    requireAllocation: z.boolean(),
    reservation: z.boolean(),
    overspend: z.enum(["HARD_BLOCK", "SOFT_WARN", "APPROVAL"]),

    // 7. Quản trị
    adminMode: z.enum(["INVITE", "EXISTING"]),
    admins: z.array(z.object({ name: z.string().trim().min(2, "adminName"), email })).max(10).default([]),
    existingUserId: z.string().optional().or(z.literal("")),
    contactName: z.string().trim().min(2, "contactName").max(120),
    contactEmail: z.string().trim().toLowerCase().email("contactEmail"),
    contactPhone: opt(30),
  })
  .superRefine((f, ctx) => {
    for (const [path, message] of Object.entries(crossFieldIssues(f))) ctx.addIssue({ code: "custom", path: [path], message });
  });

type CrossInput = {
  industry?: string; productTiers?: { name: string; bins: string }[]; contractFrom?: string; contractTo?: string;
  billingMode?: string; creditLimit?: unknown; billingCycle?: string; adminMode?: string;
  admins?: { email: string }[]; existingUserId?: string; contactPhone?: string;
};

/**
 * Quy tắc liên trường — tách riêng để wizard kiểm được theo từng bước
 * (Zod bỏ qua superRefine khi object còn lỗi ở trường khác).
 */
export function crossFieldIssues(f: CrossInput): Record<string, string> {
  const out: Record<string, string> = {};
  if (f.industry === "BANKING") {
    const tiers = f.productTiers?.length ? f.productTiers : [{ name: "", bins: "" }];
    if (tiers.some((t) => !t.name.trim() || !t.bins.trim() || parseBins(t.bins).some((b) => !BIN_RE.test(b)))) out.productTiers = "tiers";
  }
  if (f.contractTo && f.contractFrom && f.contractTo < f.contractFrom) out.contractTo = "endBeforeStart";
  if (f.billingMode === "POSTPAID" && !Number(f.creditLimit)) out.creditLimit = "creditLimit";
  if (f.billingMode === "PREPAID" && f.billingCycle !== "PER_FUNDING") out.billingCycle = "cycle";
  if (f.billingMode === "POSTPAID" && f.billingCycle === "PER_FUNDING") out.billingCycle = "cycle";
  if (f.adminMode === "INVITE" && !f.admins?.length) out.admins = "admins";
  if (f.adminMode === "EXISTING" && !f.existingUserId) out.existingUserId = "existingUser";
  if (f.contactPhone && f.contactPhone.replace(/\D/g, "").length < 9) out.contactPhone = "phone";
  const emails = (f.admins ?? []).map((a) => a.email.trim().toLowerCase());
  if (new Set(emails).size !== emails.length) out.admins = "dupAdmin";
  return out;
}

export type OnboardClientInput = z.input<typeof onboardClientSchema>;
