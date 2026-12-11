// Yêu cầu thay đổi client sau khi đã duyệt — dùng chung cho form (trình duyệt) và server action.
// Mỗi yêu cầu chứa TOÀN BỘ trạng thái đề xuất của một nhóm dữ liệu; diff tính từ before/after.
import { z } from "zod";
import { TIMEZONES } from "./catalog";
// Lưu ý: mã client, tenant, loại hình và tiền tệ KHÔNG sửa được sau khi duyệt (ảnh hưởng định danh, số dư, đối soát).
import {
  BIN_RE, BUSINESS_ROLES, CLIENT_LOCALES, CONTRACT_TYPES, GRANTABLE_FEATURES, MARKETS, PERMISSIONS, clientLabel, parseBins,
} from "./client-catalog";


export const SECTIONS = ["PROFILE", "LEGAL", "CONTRACTS", "CONTACTS", "FINANCE", "CAPABILITIES", "ADMINS"] as const;
export type Section = (typeof SECTIONS)[number];

type L = { vi: string; en: string };
export const SECTION_LABEL: Record<Section, L & { risk: "high" | "normal" }> = {
  PROFILE: { vi: "Hồ sơ tổ chức", en: "Client profile", risk: "normal" },
  LEGAL: { vi: "Pháp nhân", en: "Legal entities", risk: "high" },
  CONTRACTS: { vi: "Hợp đồng", en: "Contracts", risk: "high" },
  CONTACTS: { vi: "Liên hệ", en: "Contacts", risk: "normal" },
  FINANCE: { vi: "Tài chính & ví", en: "Finance & wallet", risk: "high" },
  CAPABILITIES: { vi: "Năng lực & quyền", en: "Capabilities & permissions", risk: "normal" },
  ADMINS: { vi: "Client Admin", en: "Client Admins", risk: "high" },
};

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "date");
const optStr = (max: number) => z.string().trim().max(max).default("");

// ── Schema trạng thái từng nhóm ─────────────────────────────────────────────
export const profileSchema = z.object({
  name: z.string().trim().min(2, "name").max(120),
  markets: z.array(z.enum(MARKETS.map((m) => m[0]) as [string, ...string[]])).min(1, "markets"),
  locales: z.array(z.enum(CLIENT_LOCALES)).min(1, "locales"),
  timezone: z.enum(TIMEZONES.map((t) => t[0]) as [string, ...string[]]),
  businessRoles: z.array(z.enum(BUSINESS_ROLES)),
  productTiers: z.array(z.object({ name: z.string().trim(), bins: z.string().trim() })).max(20),
});

export const legalSchema = z.object({
  entities: z.array(z.object({
    id: z.string().optional(),
    name: z.string().trim().min(2, "leName").max(200),
    taxId: z.string().trim().regex(/^[0-9-]{10,14}$/, "taxId"),
    regAddress: z.string().trim().min(5, "regAddress").max(300),
    billingAddress: optStr(300),
  })).min(1, "leMin").max(10),
});

export const contractsSchema = z.object({
  contracts: z.array(z.object({
    id: z.string().optional(),
    number: z.string().trim().min(3, "contractNumber").max(60),
    type: z.enum(CONTRACT_TYPES),
    legalEntityId: z.string().default(""),
    effectiveFrom: isoDate,
    expiresAt: isoDate.or(z.literal("")).default(""),
    documentName: optStr(200),
  })).min(1, "contractMin").max(30),
});

export const contactsSchema = z.object({
  contacts: z.array(z.object({
    id: z.string().optional(),
    type: z.enum(["PRIMARY", "FINANCE", "TECHNICAL", "SETTLEMENT"]),
    name: z.string().trim().min(2, "contactName").max(120),
    email: z.string().trim().toLowerCase().email("email"),
    phone: optStr(30),
  })).max(12),
});

export const financeSchema = z.object({
  billingMode: z.enum(["PREPAID", "POSTPAID"]),
  creditLimit: z.number().int().min(0).nullable(),
  billingCycle: z.enum(["PER_FUNDING", "MONTHLY", "QUARTERLY"]),
  financeFrom: isoDate.or(z.literal("")),
  walletName: optStr(80),
  spendPolicy: z.enum(["PLATFORM_TENANT", "CLIENT_CUSTOM"]),
  requireAllocation: z.boolean(),
  reservation: z.boolean(),
  overspend: z.enum(["HARD_BLOCK", "SOFT_WARN", "APPROVAL"]),
});

export const capabilitiesSchema = z.object({
  capabilities: z.array(z.enum(GRANTABLE_FEATURES as [string, ...string[]])),
  permissions: z.partialRecord(z.enum(PERMISSIONS.map((p) => p[0]) as [string, ...string[]]), z.boolean()),
  campaignApproval: z.enum(["INHERIT", "REQUIRED", "NONE"]),
});

export const adminsSchema = z.object({
  admins: z.array(z.object({
    id: z.string().optional(),
    name: z.string().trim().min(2, "adminName").max(120),
    email: z.string().trim().toLowerCase().email("email"),
  })).max(10),
});

export const SECTION_SCHEMA = {
  PROFILE: profileSchema, LEGAL: legalSchema, CONTRACTS: contractsSchema, CONTACTS: contactsSchema,
  FINANCE: financeSchema, CAPABILITIES: capabilitiesSchema, ADMINS: adminsSchema,
} as const;

export type SectionState = {
  PROFILE: z.output<typeof profileSchema>;
  LEGAL: z.output<typeof legalSchema>;
  CONTRACTS: z.output<typeof contractsSchema>;
  CONTACTS: z.output<typeof contactsSchema>;
  FINANCE: z.output<typeof financeSchema>;
  CAPABILITIES: z.output<typeof capabilitiesSchema>;
  ADMINS: z.output<typeof adminsSchema>;
};

/** Ngữ cảnh để kiểm quy tắc liên trường (biết từ client hiện tại). */
export type ChangeContext = {
  industry: string | null;
  beforeIds: string[]; // id các mục đang có — pháp nhân/hợp đồng không được xoá
  legalEntityIds: string[];
  tenantFeatures: string[];
  hasTenantAdmin: boolean; // client có Tenant Admin gắn trực tiếp → cho phép không có Client Admin
};

/** Kiểm trạng thái đề xuất. Trả về map field → mã lỗi (rỗng = hợp lệ). */
export function validateSection(section: Section, raw: unknown, ctx: ChangeContext): { data?: unknown; errors: Record<string, string> } {
  const parsed = SECTION_SCHEMA[section].safeParse(raw);
  const errors: Record<string, string> = {};
  if (!parsed.success) {
    for (const i of parsed.error.issues) {
      const key = i.path.length > 2 ? `${String(i.path[0])}.${String(i.path[1])}.${String(i.path[2])}` : String(i.path.join("."));
      errors[key] ??= i.message;
    }
    return { errors };
  }
  const d = parsed.data as Record<string, unknown>;
  const ids = (xs: { id?: string }[]) => xs.map((x) => x.id).filter(Boolean) as string[];

  if (section === "PROFILE" && ctx.industry === "BANKING") {
    const p = d as SectionState["PROFILE"];
    if (!p.productTiers.length || p.productTiers.some((t) => !t.name || !t.bins || parseBins(t.bins).some((b) => !BIN_RE.test(b))))
      errors.productTiers = "tiers";
  }
  if (section === "LEGAL") {
    const kept = new Set(ids((d as SectionState["LEGAL"]).entities));
    if (ctx.beforeIds.some((id) => !kept.has(id))) errors.entities = "noDelete";
  }
  if (section === "CONTRACTS") {
    const cs = (d as SectionState["CONTRACTS"]).contracts;
    const kept = new Set(ids(cs));
    if (ctx.beforeIds.some((id) => !kept.has(id))) errors.contracts = "noDelete";
    const nums = cs.map((c) => c.number.toUpperCase());
    if (new Set(nums).size !== nums.length) errors.contracts = "dupContract";
    cs.forEach((c, i) => {
      if (c.expiresAt && c.expiresAt < c.effectiveFrom) errors[`contracts.${i}.expiresAt`] = "endBeforeStart";
      if (c.legalEntityId && !ctx.legalEntityIds.includes(c.legalEntityId)) errors[`contracts.${i}.legalEntityId`] = "legalEntity";
    });
  }
  if (section === "CONTACTS") {
    const cs = (d as SectionState["CONTACTS"]).contacts;
    if (cs.filter((c) => c.type === "PRIMARY").length !== 1) errors.contacts = "onePrimary";
    cs.forEach((c, i) => {
      if (c.phone && c.phone.replace(/\D/g, "").length < 9) errors[`contacts.${i}.phone`] = "phone";
    });
  }
  if (section === "FINANCE") {
    const f = d as SectionState["FINANCE"];
    if (f.billingMode === "POSTPAID" && !f.creditLimit) errors.creditLimit = "creditLimit";
    if (f.billingMode === "PREPAID" && f.billingCycle !== "PER_FUNDING") errors.billingCycle = "cycle";
    if (f.billingMode === "POSTPAID" && f.billingCycle === "PER_FUNDING") errors.billingCycle = "cycle";
  }
  if (section === "CAPABILITIES") {
    const have = new Set(ctx.tenantFeatures);
    if ((d as SectionState["CAPABILITIES"]).capabilities.some((c) => !have.has(c))) errors.capabilities = "notEntitled";
  }
  if (section === "ADMINS") {
    const as = (d as SectionState["ADMINS"]).admins;
    const emails = as.map((a) => a.email);
    if (new Set(emails).size !== emails.length) errors.admins = "dupAdmin";
    if (as.length === 0 && !ctx.hasTenantAdmin) errors.admins = "admins";
  }
  return { data: parsed.data, errors };
}

// ── So sánh hai trạng thái (bỏ qua thứ tự mảng chuỗi, thứ tự khoá, quyền = false) ──
function normalize(section: Section, s: unknown): unknown {
  const o = structuredClone(s ?? {}) as Record<string, unknown>;
  const sortStr = (k: string) => Array.isArray(o[k]) && (o[k] = [...(o[k] as string[])].sort());
  if (section === "PROFILE") ["markets", "locales", "businessRoles"].forEach(sortStr);
  if (section === "CAPABILITIES") {
    sortStr("capabilities");
    const p = (o.permissions ?? {}) as Record<string, boolean>;
    o.permissions = Object.keys(p).filter((k) => p[k]).sort();
  }
  const sortKeys = (v: unknown): unknown =>
    Array.isArray(v) ? v.map(sortKeys)
      : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sortKeys((v as Record<string, unknown>)[k])]))
        : v;
  return sortKeys(o);
}
export const sameState = (section: Section, a: unknown, b: unknown) => JSON.stringify(normalize(section, a)) === JSON.stringify(normalize(section, b));

// ── Diff để hiển thị và ghi audit ───────────────────────────────────────────
export type DiffRow = { kind: "changed" | "added" | "removed"; item?: string; field: string; before?: string; after?: string };

const FIELD_LABEL: Record<string, L> = {
  name: { vi: "Tên", en: "Name" }, markets: { vi: "Thị trường", en: "Markets" }, locales: { vi: "Ngôn ngữ", en: "Languages" },
  timezone: { vi: "Múi giờ", en: "Timezone" }, businessRoles: { vi: "Vai trò nghiệp vụ", en: "Business roles" },
  productTiers: { vi: "Hạng thẻ", en: "Product tiers" }, taxId: { vi: "Mã số thuế", en: "Tax ID" },
  regAddress: { vi: "Địa chỉ đăng ký", en: "Registered address" }, billingAddress: { vi: "Địa chỉ hoá đơn", en: "Billing address" },
  number: { vi: "Số hợp đồng", en: "Number" }, type: { vi: "Loại", en: "Type" }, legalEntityId: { vi: "Pháp nhân", en: "Legal entity" },
  effectiveFrom: { vi: "Hiệu lực", en: "Effective" }, expiresAt: { vi: "Hết hạn", en: "Expires" }, documentName: { vi: "Tài liệu", en: "Document" },
  email: { vi: "Email", en: "Email" }, phone: { vi: "Điện thoại", en: "Phone" },
  billingMode: { vi: "Phương thức", en: "Billing mode" }, creditLimit: { vi: "Hạn mức tín dụng", en: "Credit limit" },
  billingCycle: { vi: "Chu kỳ đối soát", en: "Billing cycle" }, financeFrom: { vi: "Hiệu lực tài chính", en: "Finance effective" },
  walletName: { vi: "Tên ví", en: "Wallet name" }, spendPolicy: { vi: "Chính sách chi", en: "Spend policy" },
  requireAllocation: { vi: "Bắt buộc phân bổ", en: "Require allocation" }, reservation: { vi: "Giữ chỗ ngân sách", en: "Reservation" },
  overspend: { vi: "Khi vượt ngân sách", en: "On overspend" }, capabilities: { vi: "Năng lực", en: "Capabilities" },
  permissions: { vi: "Quyền", en: "Permissions" }, campaignApproval: { vi: "Duyệt chiến dịch", en: "Campaign approval" },
};
export const fieldLabel = (f: string, lang: "vi" | "en") => FIELD_LABEL[f]?.[lang] ?? f;
// Postgres JSONB tự sắp lại khoá → hiển thị theo thứ tự cố định
const FIELD_ORDER = ["type", ...Object.keys(FIELD_LABEL)];
const ordered = (keys: string[]) => [...new Set(keys)].sort((a, b) => FIELD_ORDER.indexOf(a) - FIELD_ORDER.indexOf(b));
const SET_FIELDS = new Set(["markets", "locales", "businessRoles", "capabilities", "permissions"]);

const LIST_KEY: Partial<Record<Section, string>> = { LEGAL: "entities", CONTRACTS: "contracts", CONTACTS: "contacts", ADMINS: "admins" };

function fmt(v: unknown, field: string, lang: "vi" | "en", names: Record<string, string>): string {
  if (v === null || v === undefined || v === "") return "—";
  if (typeof v === "boolean") return v ? (lang === "vi" ? "Có" : "Yes") : lang === "vi" ? "Không" : "No";
  if (field === "permissions") {
    const on = Object.keys(v as object).filter((k) => (v as Record<string, boolean>)[k]).sort();
    return on.map((k) => PERMISSIONS.find((p) => p[0] === k)?.[1] ?? k).join(", ") || "—";
  }
  if (field === "productTiers") return (v as { name: string; bins: string }[]).map((t) => `${t.name} (${t.bins})`).join("; ") || "—";
  if (field === "legalEntityId") return names[v as string] ?? (v as string);
  if (field === "creditLimit") return Number(v).toLocaleString(lang === "vi" ? "vi-VN" : "en-US");
  if (Array.isArray(v)) return [...v].sort().join(", ") || "—";
  if (typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v)) {
    const [y, m, d] = v.split("-");
    return lang === "vi" ? `${d}/${m}/${y}` : `${d} ${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][Number(m) - 1]} ${y}`;
  }
  if (typeof v === "string" && /^[A-Z_]+$/.test(v)) return clientLabel(v, lang);
  return String(v);
}

/** names: id → tên hiển thị (pháp nhân) để diff dễ đọc. */
export function diffSection(section: Section, before: unknown, after: unknown, lang: "vi" | "en", names: Record<string, string> = {}): DiffRow[] {
  const rows: DiffRow[] = [];
  const cmp = (a: unknown, b: unknown, field: string) =>
    JSON.stringify(field === "permissions" ? fmt(a, field, lang, names) : Array.isArray(a) && typeof a[0] !== "object" ? [...a].sort() : a) !==
    JSON.stringify(field === "permissions" ? fmt(b, field, lang, names) : Array.isArray(b) && typeof b[0] !== "object" ? [...b].sort() : b);
  const listKey = LIST_KEY[section];
  if (!listKey) {
    const a = (before ?? {}) as Record<string, unknown>;
    const b = (after ?? {}) as Record<string, unknown>;
    for (const k of ordered(Object.keys({ ...a, ...b }))) {
      if (!cmp(a[k] ?? null, b[k] ?? null, k)) continue;
      if (SET_FIELDS.has(k)) {
        // Tập hợp: chỉ hiện phần thêm / bớt cho dễ đọc
        const items = (v: unknown) => (k === "permissions" ? Object.keys((v as Record<string, boolean>) ?? {}).filter((x) => (v as Record<string, boolean>)[x]) : ((v as string[]) ?? []));
        const A0 = items(a[k]), B0 = items(b[k]);
        const show = (xs: string[]) => fmt(k === "permissions" ? Object.fromEntries(xs.map((x) => [x, true])) : xs, k, lang, names);
        const added = B0.filter((x) => !A0.includes(x)), removed = A0.filter((x) => !B0.includes(x));
        if (added.length) rows.push({ kind: "added", field: k, after: show(added) });
        if (removed.length) rows.push({ kind: "removed", field: k, before: show(removed) });
        continue;
      }
      rows.push({ kind: "changed", field: k, before: fmt(a[k], k, lang, names), after: fmt(b[k], k, lang, names) });
    }
    return rows;
  }
  type Item = Record<string, unknown> & { id?: string };
  const A = ((before as Record<string, Item[]>)?.[listKey] ?? []) as Item[];
  const B = ((after as Record<string, Item[]>)?.[listKey] ?? []) as Item[];
  const title = (x: Item) => String(x.number ?? x.name ?? x.email ?? "");
  const byId = new Map(A.filter((x) => x.id).map((x) => [x.id!, x]));
  for (const b of B) {
    const a = b.id ? byId.get(b.id) : undefined;
    if (!a) {
      rows.push({ kind: "added", item: title(b), field: "", after: ordered(Object.keys(b)).filter((k) => k !== "id" && b[k] !== "").map((k) => `${fieldLabel(k, lang)}: ${fmt(b[k], k, lang, names)}`).join(" · ") });
      continue;
    }
    byId.delete(b.id!);
    for (const k of ordered(Object.keys({ ...a, ...b }))) {
      if (k === "id") continue;
      if (cmp(a[k] ?? "", b[k] ?? "", k)) rows.push({ kind: "changed", item: title(a), field: k, before: fmt(a[k], k, lang, names), after: fmt(b[k], k, lang, names) });
    }
  }
  for (const a of byId.values()) rows.push({ kind: "removed", item: title(a), field: "", before: title(a) });
  return rows;
}
