"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AlertTriangle, Check, CheckCircle2, Circle, Info, Lock, Plus, ShieldCheck, Trash2 } from "lucide-react";
import { CURRENCIES, FEATURES, TIMEZONES } from "@/lib/catalog";
import {
  BUSINESS_ROLES, CAPABILITY_GROUPS, CLIENT_LOCALES, CONTRACT_TYPES, INDUSTRIES, INDUSTRY_LABEL, MARKETS, OPERATING_MODELS,
  PERMISSIONS, PERMISSION_PRESET, ROLES_BY_INDUSTRY, clientCodeFromName, clientLabel, localesForMarkets, readiness,
  type IndustryCode,
} from "@/lib/client-catalog";
import { crossFieldIssues, onboardClientSchema, type OnboardClientInput } from "@/lib/client-validation";
import { isClientCodeTaken, onboardClient } from "@/app/actions/clients";
import { Card, Field, btn, input } from "@/components/ui";
import { cn } from "@/lib/format";
import type { Lang } from "@/lib/i18n";

export type TenantOption = {
  code: string; name: string; currency: string; timezone: string; structureMode: string;
  clientsCap: number; clientsUsed: number; features: string[];
  tenantAdmins: { id: string; name: string; email: string }[];
};

type Tier = { name: string; bins: string };
type Admin = { name: string; email: string };

type Form = {
  tenantCode: string;
  name: string; code: string; industry: IndustryCode | ""; markets: string[]; locales: string[];
  currency: string; timezone: string; productTiers: Tier[];
  leName: string; taxId: string; regAddress: string; billingAddress: string;
  contractNumber: string; contractType: (typeof CONTRACT_TYPES)[number]; contractFrom: string; contractTo: string; contractDoc: string;
  billingMode: "PREPAID" | "POSTPAID"; creditLimit: number; billingCycle: "PER_FUNDING" | "MONTHLY" | "QUARTERLY"; financeFrom: string;
  permissions: Record<string, boolean>; campaignApproval: "INHERIT" | "REQUIRED" | "NONE";
  capabilities: string[]; businessRoles: string[];
  walletName: string; spendPolicy: "PLATFORM_TENANT" | "CLIENT_CUSTOM"; requireAllocation: boolean; reservation: boolean;
  overspend: "HARD_BLOCK" | "SOFT_WARN" | "APPROVAL";
  adminMode: "INVITE" | "EXISTING"; admins: Admin[]; existingUserId: string;
  contactName: string; contactEmail: string; contactPhone: string;
};

export type DraftSeed = Omit<Form, "tenantCode" | "adminMode" | "existingUserId" | "industry" | "permissions" | "contractType" | "billingMode" | "billingCycle" | "campaignApproval" | "spendPolicy" | "overspend"> & {
  tenantCode: string; statusReason: string | null; industry: string; permissions: Record<string, boolean> | null;
  contractType: string; billingMode: string; billingCycle: string; campaignApproval: string; spendPolicy: string; overspend: string;
};

const todayISO = () => new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 10);

function blank(t?: TenantOption): Form {
  return {
    tenantCode: t?.code ?? "",
    name: "", code: "", industry: "", markets: ["VN"], locales: ["vi-VN"],
    currency: t?.currency ?? "VND", timezone: t?.timezone ?? "Asia/Ho_Chi_Minh", productTiers: [],
    leName: "", taxId: "", regAddress: "", billingAddress: "",
    contractNumber: "", contractType: "MASTER_SERVICE_AGREEMENT", contractFrom: todayISO(), contractTo: "", contractDoc: "",
    billingMode: "PREPAID", creditLimit: 0, billingCycle: "PER_FUNDING", financeFrom: todayISO(),
    permissions: { ...PERMISSION_PRESET.CLIENT_SELF }, campaignApproval: "REQUIRED",
    capabilities: [], businessRoles: [],
    walletName: "", spendPolicy: "PLATFORM_TENANT", requireAllocation: true, reservation: true, overspend: "HARD_BLOCK",
    adminMode: "INVITE", admins: [{ name: "", email: "" }], existingUserId: "",
    contactName: "", contactEmail: "", contactPhone: "",
  };
}

function fromDraft(d: DraftSeed): Form {
  return {
    ...blank(),
    ...d,
    industry: (d.industry || "") as Form["industry"],
    markets: d.markets.length ? d.markets : ["VN"],
    locales: d.locales.length ? d.locales : ["vi-VN"],
    permissions: d.permissions ?? { ...PERMISSION_PRESET.CLIENT_SELF },
    contractType: d.contractType as Form["contractType"],
    contractFrom: d.contractFrom || todayISO(),
    billingMode: d.billingMode as Form["billingMode"],
    billingCycle: d.billingCycle as Form["billingCycle"],
    campaignApproval: d.campaignApproval as Form["campaignApproval"],
    spendPolicy: d.spendPolicy as Form["spendPolicy"],
    overspend: d.overspend as Form["overspend"],
    adminMode: "INVITE",
    admins: d.admins.length ? d.admins : [{ name: "", email: "" }],
    existingUserId: "",
  };
}

// Trường nào thuộc bước nào — báo lỗi theo bước
const BY_STEP: string[][] = [
  ["tenantCode", "name", "code", "industry", "markets", "locales", "productTiers"],
  ["leName", "taxId", "regAddress", "billingAddress", "contractNumber", "contractFrom", "contractTo"],
  ["creditLimit", "billingCycle", "financeFrom"],
  ["permissions"],
  ["capabilities"],
  ["walletName"],
  ["admins", "existingUserId", "contactName", "contactEmail", "contactPhone"],
  [],
];

function Sel({ id, label, value, options, onChange, required, err, hint }: {
  id: string; label: string; value: string; options: [string, string][]; onChange: (v: string) => void;
  required?: boolean; err?: string; hint?: string;
}) {
  return (
    <Field label={label} htmlFor={id} required={required} error={err} hint={hint}>
      <select id={id} className={input} value={value} aria-invalid={!!err} onChange={(e) => onChange(e.target.value)}>
        {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
    </Field>
  );
}

function Section({ title, desc }: { title: string; desc?: string }) {
  return (
    <div className="border-t border-line pt-5 first:border-t-0 first:pt-0 md:col-span-2">
      <h3 className="text-[15px] font-semibold">{title}</h3>
      {desc && <p className="text-[12.5px] text-muted">{desc}</p>}
    </div>
  );
}

function Chip({ on, onClick, children, disabled }: { on: boolean; onClick: () => void; children: React.ReactNode; disabled?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] disabled:cursor-not-allowed disabled:opacity-50",
        on ? "border-primary bg-primary-50 font-medium text-primary" : "border-line bg-white text-ink hover:bg-primary-50",
      )}
    >
      {on && <Check size={13} aria-hidden />}
      {children}
    </button>
  );
}

function Toggle({ id, label, desc, checked, onChange }: { id: string; label: string; desc?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-white p-3.5">
      <input id={id} type="checkbox" className="mt-0.5 h-4 w-4 accent-[var(--color-primary)]" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>
        <span className="block text-[13.5px] font-medium">{label}</span>
        {desc && <span className="block text-[12px] text-muted">{desc}</span>}
      </span>
    </label>
  );
}

const toggle = (xs: string[], v: string) => (xs.includes(v) ? xs.filter((x) => x !== v) : [...xs, v]);

export function OnboardClientWizard({ lang, tenants, initialTenant, draft }: { lang: Lang; tenants: TenantOption[]; initialTenant: string; draft: DraftSeed | null }) {
  const T = (vi: string, en: string) => (lang === "vi" ? vi : en);
  const router = useRouter();
  const [f, setForm] = useState<Form>(() => (draft ? fromDraft(draft) : blank(tenants.find((t) => t.code === initialTenant))));
  const [codeTouched, setCodeTouched] = useState(!!draft);
  const [step, setStep] = useState(0);
  const [tried, setTried] = useState<Record<number, boolean>>({});
  const [serverErr, setServerErr] = useState<Record<string, string>>({});
  const [takenCode, setTakenCode] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const [done, setDone] = useState<{ code: string } | null>(null);

  const set = (patch: Partial<Form>) => {
    setForm((x) => ({ ...x, ...patch }));
    setServerErr({});
  };
  const tenant = tenants.find((t) => t.code === f.tenantCode);
  const entitled = useMemo(() => new Set(tenant?.features ?? []), [tenant]);
  const code = codeTouched ? f.code : clientCodeFromName(f.name);

  const payload = (): OnboardClientInput => ({
    tenantCode: f.tenantCode, draftCode: draft?.code,
    name: f.name, code, industry: f.industry as IndustryCode, markets: f.markets, locales: f.locales as OnboardClientInput["locales"],
    currency: f.currency as OnboardClientInput["currency"], timezone: f.timezone,
    productTiers: f.industry === "BANKING" ? f.productTiers : [],
    leName: f.leName, taxId: f.taxId, regAddress: f.regAddress, billingAddress: f.billingAddress,
    contractNumber: f.contractNumber, contractType: f.contractType, contractFrom: f.contractFrom, contractTo: f.contractTo, contractDoc: f.contractDoc,
    billingMode: f.billingMode, creditLimit: f.billingMode === "POSTPAID" ? Number(f.creditLimit) || 0 : undefined,
    billingCycle: f.billingCycle, financeFrom: f.financeFrom,
    operatingModel: "CLIENT_SELF", permissions: f.permissions, campaignApproval: f.campaignApproval,
    capabilities: f.capabilities, businessRoles: f.businessRoles as OnboardClientInput["businessRoles"],
    walletName: f.walletName, spendPolicy: f.spendPolicy, requireAllocation: f.requireAllocation, reservation: f.reservation, overspend: f.overspend,
    adminMode: f.adminMode, admins: f.adminMode === "INVITE" ? f.admins : [], existingUserId: f.adminMode === "EXISTING" ? f.existingUserId : "",
    contactName: f.contactName, contactEmail: f.contactEmail, contactPhone: f.contactPhone,
  });

  const MSG: Record<string, string> = {
    tenant: T("Chọn tenant.", "Choose a tenant."),
    tenantInactive: T("Tenant không ở trạng thái Hoạt động / Dùng thử.", "The tenant is not Active / Trial."),
    clientCap: T("Tenant đã dùng hết hạn mức số client theo gói.", "The tenant has reached its client limit."),
    draftInvalid: T("Bản nháp không còn hợp lệ — tải lại trang.", "The draft is no longer valid — reload the page."),
    name: T("Nhập tên tổ chức (ít nhất 2 ký tự).", "Enter the organization name (at least 2 characters)."),
    code: T("Mã client cần 3–48 ký tự.", "Client code needs 3–48 characters."),
    codeFormat: T("Mã chỉ gồm chữ in hoa, số và dấu gạch dưới.", "Code may only contain A–Z, 0–9 and underscores."),
    codeTaken: T("Mã này đã có client dùng — chọn mã khác.", "This code is already used — choose another."),
    industry: T("Chọn loại hình.", "Choose an industry."),
    markets: T("Chọn ít nhất một thị trường.", "Choose at least one market."),
    locales: T("Chọn ít nhất một ngôn ngữ.", "Choose at least one language."),
    tiers: T("Ngân hàng cần ít nhất một hạng thẻ, mỗi hạng có tên và BIN hợp lệ (6–8 số hoặc dải 455677-455679).", "Banks need at least one product tier, each with a name and valid BINs (6–8 digits or a range 455677-455679)."),
    leName: T("Nhập tên pháp nhân.", "Enter the legal entity name."),
    taxId: T("Mã số thuế gồm 10–14 chữ số (có thể có dấu -).", "Tax ID must be 10–14 digits (hyphens allowed)."),
    regAddress: T("Nhập địa chỉ đăng ký kinh doanh.", "Enter the registered address."),
    contractNumber: T("Nhập số hợp đồng.", "Enter the contract number."),
    date: T("Chọn ngày hợp lệ.", "Choose a valid date."),
    endBeforeStart: T("Ngày hết hạn phải sau ngày hiệu lực.", "Expiry must be after the effective date."),
    creditLimit: T("Trả sau cần hạn mức tín dụng lớn hơn 0.", "Postpaid needs a credit limit above 0."),
    cycle: T("Chu kỳ không khớp phương thức: Trả trước → mỗi lần nạp ví; Trả sau → tháng/quý.", "Cycle doesn't match the mode: Prepaid → per funding; Postpaid → monthly/quarterly."),
    notEntitled: T("Có năng lực tenant chưa được cấp.", "Some capabilities are not enabled for the tenant."),
    admins: T("Mời ít nhất một Client Admin.", "Invite at least one Client Admin."),
    adminName: T("Nhập họ tên cho mọi Client Admin.", "Enter a name for every Client Admin."),
    email: T("Email chưa đúng định dạng.", "Enter a valid email."),
    dupAdmin: T("Email Client Admin bị trùng.", "Duplicate Client Admin email."),
    adminEmailTaken: T("Email này đã có tài khoản trên nền tảng.", "This email already has an account on the platform."),
    existingUser: T("Chọn một Tenant Admin của tenant này.", "Choose a Tenant Admin of this tenant."),
    contactName: T("Nhập tên người liên hệ.", "Enter the contact name."),
    contactEmail: T("Email liên hệ chưa hợp lệ.", "Enter a valid contact email."),
    phone: T("Số điện thoại cần ít nhất 9 chữ số.", "Phone needs at least 9 digits."),
  };

  const errors = useMemo(() => {
    const e: Record<string, string> = {};
    const data = payload();
    const r = onboardClientSchema.safeParse(data);
    if (!r.success) for (const i of r.error.issues) e[String(i.path[0])] ??= MSG[i.message] ?? MSG[String(i.path[0])] ?? i.message;
    for (const [k, v] of Object.entries(crossFieldIssues(data))) e[k] ??= MSG[v] ?? v;
    if (!f.tenantCode) e.tenantCode = MSG.tenant;
    else if (tenant && !draft && tenant.clientsUsed >= tenant.clientsCap) e.tenantCode = MSG.clientCap;
    if (takenCode && takenCode === code) e.code = MSG.codeTaken;
    for (const [k, v] of Object.entries(serverErr)) e[k] = MSG[v] ?? v;
    return e;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [f, code, takenCode, serverErr, lang, tenant]);

  const stepOk = (i: number) => BY_STEP[i].every((k) => !errors[k]);
  const shown = (k: string) => {
    const i = BY_STEP.findIndex((a) => a.includes(k));
    return tried[i] || serverErr[k] ? errors[k] : undefined;
  };

  const titles = [
    T("Hồ sơ", "Profile"), T("Pháp lý & HĐ", "Legal & contract"), T("Tài chính", "Finance"), T("Vận hành", "Operating model"),
    T("Năng lực", "Capabilities"), T("Ví", "Wallet"), T("Quản trị", "Administration"), T("Xem lại", "Review"),
  ];
  const LAST = titles.length - 1;

  const ready = readiness({
    industry: f.industry || null, markets: f.markets,
    legalEntities: f.leName && !errors.leName && !errors.taxId && !errors.regAddress ? 1 : 0,
    contracts: f.contractNumber && !errors.contractNumber ? 1 : 0,
    hasFinance: !errors.creditLimit && !errors.billingCycle,
    admins: f.adminMode === "INVITE" ? (errors.admins ? 0 : f.admins.length) : f.existingUserId ? 1 : 0,
    primaryContact: !errors.contactName && !errors.contactEmail,
  });

  const submit = () =>
    start(async () => {
      const res = await onboardClient(payload());
      if (res.ok) {
        setDone({ code: res.data!.code });
        router.refresh();
      } else if (res.fields) {
        setServerErr(res.fields);
        if (res.fields.code === "codeTaken") setTakenCode(code);
        const firstBad = BY_STEP.findIndex((a) => a.some((k) => res.fields![k]));
        if (firstBad >= 0) {
          setTried((t) => ({ ...t, [firstBad]: true }));
          setStep(firstBad);
        }
      }
    });

  const next = () => {
    if (!stepOk(step)) {
      setTried((t) => ({ ...t, [step]: true }));
      return;
    }
    if (step === 0) {
      start(async () => {
        const taken = await isClientCodeTaken(code, draft?.code);
        if (taken) {
          setTakenCode(code);
          setTried((t) => ({ ...t, 0: true }));
        } else setStep(1);
      });
      return;
    }
    if (step < LAST) return setStep(step + 1);
    submit();
  };

  const ev = (k: keyof Form) => (e: { target: { value: string } }) => set({ [k]: e.target.value } as Partial<Form>);
  const L = (v: string) => clientLabel(v, lang);
  const optional = T("Không bắt buộc", "Optional");
  const featureName = (code: string) => {
    const d = FEATURES.find((x) => x.feature === code);
    return d ? d[lang] : code;
  };

  const pickTenant = (code: string) => {
    const t = tenants.find((x) => x.code === code);
    set({ tenantCode: code, currency: t?.currency ?? f.currency, timezone: t?.timezone ?? f.timezone, capabilities: f.capabilities.filter((c) => t?.features.includes(c)), existingUserId: "" });
  };
  const pickIndustry = (v: string) => {
    const ind = v as IndustryCode;
    set({
      industry: ind,
      businessRoles: ind ? ROLES_BY_INDUSTRY[ind] : [],
      productTiers: ind === "BANKING" && f.productTiers.length === 0 ? [{ name: "", bins: "" }] : f.productTiers,
    });
  };
  const pickMarkets = (m: string) => {
    const markets = toggle(f.markets, m);
    set({ markets, locales: localesForMarkets(markets) });
  };
  const pickBilling = (mode: Form["billingMode"]) => set({ billingMode: mode, billingCycle: mode === "PREPAID" ? "PER_FUNDING" : "MONTHLY" });

  if (done) {
    return (
      <Card>
        <div className="flex flex-col items-center gap-3 py-10 text-center">
          <CheckCircle2 size={48} className="text-green-600" aria-hidden />
          <h2 className="text-[22px] font-semibold">{T(`Đã gửi duyệt ${f.name.trim()}`, `${f.name.trim()} submitted for approval`)}</h2>
          <p className="max-w-lg text-muted">
            {T(
              `Mã ${done.code} · trạng thái Chờ duyệt. Một Platform Admin khác (không phải bạn) cần duyệt trước khi client hoạt động.`,
              `Code ${done.code} · Pending approval. Another Platform Admin (not you) must approve before the client goes live.`,
            )}
          </p>
          <div className="mt-2 flex gap-2">
            <Link href={`/clients/${done.code}`} className={btn.primary}>{T("Xem client", "View client")}</Link>
            <Link href="/clients" className={btn.secondary}>{T("Về danh sách", "Back to list")}</Link>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
      <Card>
        <ol className="mb-6 grid grid-cols-4 gap-2 md:grid-cols-8" aria-label={T("Các bước", "Steps")}>
          {titles.map((t, i) => {
            const isErr = tried[i] && !stepOk(i) && i === step;
            return (
              <li key={t} className="flex flex-col gap-2" aria-current={i === step ? "step" : undefined}>
                <span className={cn("h-1.5 rounded-full", i < step ? "bg-primary" : i === step ? (isErr ? "bg-red-500" : "bg-primary/60") : "bg-line")} />
                <span className={cn("flex items-center gap-1.5 text-[12px]", i === step ? "font-semibold text-ink" : "text-muted")}>
                  {i < step ? <Check size={13} className="text-primary" aria-hidden /> : <span className="tabular-nums">{i + 1}.</span>}
                  {t}
                </span>
              </li>
            );
          })}
        </ol>

        <div className="mb-5 text-[12px] font-medium uppercase tracking-wider text-muted">
          {T("Bước ", "Step ")}{step + 1} / {titles.length} · {titles[step]}
        </div>

        {draft?.statusReason && step === 0 && (
          <div className="mb-5 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-[13px] text-amber-900" role="note">
            <AlertTriangle size={18} className="shrink-0" aria-hidden />
            <div><b>{T("Lý do trả về:", "Returned because:")}</b> {draft.statusReason}</div>
          </div>
        )}

        {step === 0 && (
          <div className="grid gap-5 md:grid-cols-2">
            <Section title={T("Thuộc tenant", "Parent tenant")} desc={T("Client là tổ chức khách hàng hoạt động bên trong ranh giới của một tenant.", "A client is a customer organization operating inside a tenant boundary.")} />
            <Sel
              id="tenantCode" label="Tenant" required err={shown("tenantCode")}
              value={f.tenantCode}
              options={[["", T("— Chọn tenant —", "— Choose a tenant —")], ...tenants.map((t): [string, string] => [t.code, `${t.name} · ${t.clientsUsed}/${t.clientsCap} client`])]}
              onChange={(v) => !draft && pickTenant(v)}
              hint={draft ? T("Không đổi tenant khi hoàn thiện bản nháp.", "The tenant is fixed for a draft.") : undefined}
            />
            <div className="self-end pb-2 text-[12.5px] text-muted">
              {tenant && T(`${tenant.features.length} năng lực đang bật · ${tenant.tenantAdmins.length} Tenant Admin`, `${tenant.features.length} capabilities enabled · ${tenant.tenantAdmins.length} Tenant Admin(s)`)}
            </div>

            <Section title={T("Hồ sơ tổ chức", "Client profile")} />
            <Field label={T("Tên tổ chức", "Organization name")} required htmlFor="name" error={shown("name")}>
              <input id="name" className={input} value={f.name} aria-invalid={!!shown("name")} onChange={(e) => { set({ name: e.target.value }); setTakenCode(null); }} autoFocus />
            </Field>
            <Field label={T("Mã client", "Client code")} required htmlFor="code" error={shown("code")} hint={T("Tự sinh từ tên, duy nhất trên nền tảng.", "Generated from the name, unique across the platform.")}>
              <input id="code" className={input + " font-mono"} value={code} aria-invalid={!!shown("code")} onChange={(e) => { setCodeTouched(true); set({ code: e.target.value.toUpperCase() }); setTakenCode(null); }} />
            </Field>
            <Sel id="industry" label={T("Loại hình", "Industry")} required err={shown("industry")} value={f.industry}
              options={[["", T("— Chọn —", "— Choose —")], ...INDUSTRIES.map((i): [string, string] => [i, INDUSTRY_LABEL[i][lang]])]} onChange={pickIndustry} />
            <Sel id="currency" label={T("Tiền tệ", "Currency")} value={f.currency} options={CURRENCIES.map((c) => [c, c])} onChange={(v) => set({ currency: v })} />
            <Field label={T("Thị trường", "Markets")} required error={shown("markets")}>
              <div className="flex flex-wrap gap-2">
                {MARKETS.map(([m, l]) => <Chip key={m} on={f.markets.includes(m)} onClick={() => pickMarkets(m)}>{l[lang]}</Chip>)}
              </div>
            </Field>
            <Field label={T("Ngôn ngữ", "Languages")} required error={shown("locales")} hint={T("Tự gợi ý theo thị trường, có thể chỉnh.", "Suggested from markets, editable.")}>
              <div className="flex flex-wrap gap-2">
                {CLIENT_LOCALES.map((l) => <Chip key={l} on={f.locales.includes(l)} onClick={() => set({ locales: toggle(f.locales, l) })}>{l}</Chip>)}
              </div>
            </Field>
            <Sel id="timezone" label={T("Múi giờ", "Timezone")} value={f.timezone} options={TIMEZONES} onChange={(v) => set({ timezone: v })} />

            {f.industry === "BANKING" && (
              <>
                <Section title={T("Hạng thẻ & BIN", "Product tiers & BINs")} desc={T("Dùng để xác định quyền lợi theo hạng thẻ. Nhập BIN 6–8 số, cách nhau bằng dấu phẩy; dải dùng dấu gạch.", "Used for tier-based benefits. Enter 6–8 digit BINs separated by commas; ranges use a hyphen.")} />
                <div className="space-y-3 md:col-span-2">
                  {f.productTiers.map((t, i) => (
                    <div key={i} className="grid gap-3 md:grid-cols-[1fr_2fr_auto]">
                      <input aria-label={T(`Tên hạng ${i + 1}`, `Tier ${i + 1} name`)} className={input} placeholder="Visa Platinum" value={t.name}
                        onChange={(e) => set({ productTiers: f.productTiers.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)) })} />
                      <input aria-label={T(`BIN hạng ${i + 1}`, `Tier ${i + 1} BINs`)} className={input + " font-mono"} placeholder="455677, 455680-455689" value={t.bins}
                        onChange={(e) => set({ productTiers: f.productTiers.map((x, j) => (j === i ? { ...x, bins: e.target.value } : x)) })} />
                      <button type="button" className={btn.ghost} aria-label={T("Xoá hạng", "Remove tier")} onClick={() => set({ productTiers: f.productTiers.filter((_, j) => j !== i) })}>
                        <Trash2 size={15} aria-hidden />
                      </button>
                    </div>
                  ))}
                  <button type="button" className={btn.ghost} onClick={() => set({ productTiers: [...f.productTiers, { name: "", bins: "" }] })}>
                    <Plus size={15} aria-hidden /> {T("Thêm hạng thẻ", "Add tier")}
                  </button>
                  {shown("productTiers") && <p className="text-[12px] text-red-600" role="alert">{shown("productTiers")}</p>}
                  <p className="flex gap-2 text-[12px] text-muted"><Info size={14} className="shrink-0" aria-hidden />
                    {T("Chỉ lưu BIN (6–8 số đầu), không lưu số thẻ đầy đủ — nằm ngoài phạm vi PCI DSS cardholder data.", "Only BINs (first 6–8 digits) are stored, never full card numbers — outside PCI DSS cardholder-data scope.")}
                  </p>
                </div>
              </>
            )}
          </div>
        )}

        {step === 1 && (
          <div className="grid gap-5 md:grid-cols-2">
            <Section title={T("Pháp nhân", "Legal entity")} desc={T("Pháp nhân ký hợp đồng và nhận hoá đơn.", "The entity that signs the contract and receives invoices.")} />
            <Field label={T("Tên pháp nhân", "Legal name")} required htmlFor="leName" error={shown("leName")}>
              <input id="leName" className={input} value={f.leName} aria-invalid={!!shown("leName")} onChange={ev("leName")} placeholder="Ngân hàng TMCP …" />
            </Field>
            <Field label={T("Mã số thuế", "Tax ID")} required htmlFor="taxId" error={shown("taxId")}>
              <input id="taxId" className={input + " font-mono"} value={f.taxId} aria-invalid={!!shown("taxId")} onChange={ev("taxId")} placeholder="0301234567" />
            </Field>
            <Field label={T("Địa chỉ đăng ký", "Registered address")} required htmlFor="regAddress" error={shown("regAddress")}>
              <input id="regAddress" className={input} value={f.regAddress} aria-invalid={!!shown("regAddress")} onChange={ev("regAddress")} />
            </Field>
            <Field label={T("Địa chỉ nhận hoá đơn", "Billing address")} htmlFor="billingAddress" hint={T("Bỏ trống nếu trùng địa chỉ đăng ký", "Leave blank if same as registered")}>
              <input id="billingAddress" className={input} value={f.billingAddress} onChange={ev("billingAddress")} />
            </Field>

            <Section title={T("Hợp đồng", "Contract")} />
            <Field label={T("Số hợp đồng", "Contract number")} required htmlFor="contractNumber" error={shown("contractNumber")}>
              <input id="contractNumber" className={input + " font-mono"} value={f.contractNumber} aria-invalid={!!shown("contractNumber")} onChange={ev("contractNumber")} placeholder="MSA-2026-001" />
            </Field>
            <Sel id="contractType" label={T("Loại hợp đồng", "Contract type")} value={f.contractType} options={CONTRACT_TYPES.map((c) => [c, L(c)])} onChange={(v) => set({ contractType: v as Form["contractType"] })} />
            <Field label={T("Hiệu lực từ", "Effective from")} required htmlFor="contractFrom" error={shown("contractFrom")}>
              <input id="contractFrom" type="date" className={input} value={f.contractFrom} onChange={ev("contractFrom")} />
            </Field>
            <Field label={T("Hết hạn", "Expires")} htmlFor="contractTo" error={shown("contractTo")} hint={optional}>
              <input id="contractTo" type="date" className={input} value={f.contractTo} aria-invalid={!!shown("contractTo")} onChange={ev("contractTo")} />
            </Field>
            <Field label={T("Tài liệu tham chiếu", "Document reference")} htmlFor="contractDoc" hint={T("Tên file / mã lưu trữ trên hệ thống quản lý hợp đồng. Chưa hỗ trợ tải file.", "File name / DMS reference. File upload is not supported yet.")}>
              <input id="contractDoc" className={input} value={f.contractDoc} onChange={ev("contractDoc")} />
            </Field>
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-5 md:grid-cols-2">
            <Section title={T("Phương thức thanh toán", "Billing mode")} />
            <div className="grid gap-3 md:col-span-2 md:grid-cols-2" role="radiogroup" aria-label={T("Phương thức thanh toán", "Billing mode")}>
              {(["PREPAID", "POSTPAID"] as const).map((m) => (
                <button key={m} type="button" role="radio" aria-checked={f.billingMode === m} onClick={() => pickBilling(m)}
                  className={cn("rounded-2xl border p-4 text-left", f.billingMode === m ? "border-primary bg-primary-50" : "border-line bg-white hover:bg-primary-50")}>
                  <div className="font-semibold">{L(m)}</div>
                  <div className="text-[12.5px] text-muted">
                    {m === "PREPAID" ? T("Nạp ví trước, chi trong số dư. Hoá đơn mỗi lần nạp.", "Fund the wallet first, spend within balance. Invoice per funding.")
                      : T("Chi trước theo hạn mức tín dụng, đối soát định kỳ.", "Spend against a credit limit, reconcile periodically.")}
                  </div>
                </button>
              ))}
            </div>
            {f.billingMode === "POSTPAID" && (
              <Field label={T(`Hạn mức tín dụng (${f.currency})`, `Credit limit (${f.currency})`)} required htmlFor="creditLimit" error={shown("creditLimit")}>
                <input id="creditLimit" type="number" min={0} step={1000000} className={input} value={f.creditLimit || ""} aria-invalid={!!shown("creditLimit")} onChange={(e) => set({ creditLimit: Number(e.target.value) })} />
              </Field>
            )}
            <Sel id="billingCycle" label={T("Chu kỳ đối soát", "Billing cycle")} err={shown("billingCycle")} value={f.billingCycle}
              options={(f.billingMode === "PREPAID" ? ["PER_FUNDING"] : ["MONTHLY", "QUARTERLY"]).map((c) => [c, L(c)])}
              onChange={(v) => set({ billingCycle: v as Form["billingCycle"] })} />
            <Field label={T("Hiệu lực tài chính từ", "Finance effective from")} htmlFor="financeFrom" error={shown("financeFrom")}>
              <input id="financeFrom" type="date" className={input} value={f.financeFrom} onChange={ev("financeFrom")} />
            </Field>
            {f.billingMode === "POSTPAID" && (
              <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-[13px] text-amber-900 md:col-span-2" role="note">
                <AlertTriangle size={18} className="shrink-0" aria-hidden />
                {T("Trả sau tạo rủi ro tín dụng cho UrBox: cần Finance xác nhận hạn mức và điều khoản thanh toán trong hợp đồng trước khi duyệt.", "Postpaid creates credit exposure for UrBox: Finance must confirm the limit and payment terms in the contract before approval.")}
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <div className="grid gap-3 md:grid-cols-3" role="radiogroup" aria-label={T("Mô hình vận hành", "Operating model")}>
              {OPERATING_MODELS.map((m) => (
                <div key={m.code} role="radio" aria-checked={m.code === "CLIENT_SELF"} aria-disabled={!m.mvp}
                  className={cn("rounded-2xl border p-4", m.code === "CLIENT_SELF" ? "border-primary bg-primary-50" : "border-line bg-white opacity-60")}>
                  <div className="flex items-center justify-between font-semibold">
                    {m.title}
                    {!m.mvp && <span className="inline-flex items-center gap-1 text-[11px] font-medium text-muted"><Lock size={12} aria-hidden />{T("Sắp có", "Soon")}</span>}
                  </div>
                  <div className="text-[12.5px] text-muted">{m[lang]}</div>
                </div>
              ))}
            </div>
            <div>
              <h3 className="mb-2 text-[15px] font-semibold">{T("Quyền của client", "Client permissions")}</h3>
              <div className="grid gap-2 md:grid-cols-2">
                {PERMISSIONS.map(([k, label]) => (
                  <Toggle key={k} id={`perm-${k}`} label={label} checked={!!f.permissions[k]} onChange={(v) => set({ permissions: { ...f.permissions, [k]: v } })} />
                ))}
              </div>
            </div>
            {shown("permissions") && <p className="text-[12px] text-red-600" role="alert">{shown("permissions")}</p>}
            <div className="max-w-sm">
              <Sel id="campaignApproval" label={T("Duyệt chiến dịch", "Campaign approval")} value={f.campaignApproval}
                options={(["REQUIRED", "INHERIT", "NONE"] as const).map((c) => [c, L(c)])} onChange={(v) => set({ campaignApproval: v as Form["campaignApproval"] })} />
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-5">
            <p className="text-[13px] text-muted">
              {T("Chỉ cấp được năng lực mà tenant đang có. Năng lực tenant chưa bật bị khoá.", "Only capabilities the tenant has can be granted. Others are locked.")}
            </p>
            {shown("capabilities") && <p className="text-[12px] text-red-600" role="alert">{shown("capabilities")}</p>}
            <div className="grid gap-3 md:grid-cols-2">
              {CAPABILITY_GROUPS.map((g) => (
                <div key={g.en} className="rounded-2xl border border-line bg-white p-4">
                  <div className="mb-2 font-semibold">{g[lang]}</div>
                  <div className="space-y-2">
                    {g.features.map((ft) => {
                      const ok = entitled.has(ft);
                      return (
                        <label key={ft} className={cn("flex items-center gap-2 text-[13.5px]", !ok && "text-muted")}>
                          <input type="checkbox" className="h-4 w-4 accent-[var(--color-primary)]" disabled={!ok}
                            checked={f.capabilities.includes(ft)} onChange={() => set({ capabilities: toggle(f.capabilities, ft) })} />
                          {featureName(ft)}
                          {!ok && <Lock size={12} aria-label={T("Tenant chưa có", "Not enabled for tenant")} />}
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
            <div>
              <h3 className="mb-1 text-[15px] font-semibold">{T("Vai trò nghiệp vụ", "Business roles")}</h3>
              <p className="mb-2 text-[12.5px] text-muted">{T("Gợi ý theo loại hình, có thể chỉnh.", "Suggested by industry, editable.")}</p>
              <div className="flex flex-wrap gap-2">
                {BUSINESS_ROLES.map((r) => <Chip key={r} on={f.businessRoles.includes(r)} onClick={() => set({ businessRoles: toggle(f.businessRoles, r) })}>{r}</Chip>)}
              </div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="grid gap-5 md:grid-cols-2">
            <div className="flex gap-3 rounded-xl border border-primary-200 bg-primary-50 p-4 text-[13px] text-primary-600 md:col-span-2" role="note">
              <Info size={18} className="shrink-0" aria-hidden />
              {T("Đây là cấu hình chính sách ví. Ví thực (số dư, nạp, phân bổ) được tạo ở module Wallet sau khi client được duyệt.", "This is the wallet policy. The actual wallet (balance, funding, allocation) is created in the Wallet module after approval.")}
            </div>
            <Field label={T("Tên ví", "Wallet name")} htmlFor="walletName" hint={T(`Mặc định: ${f.name || "…"} wallet`, `Default: ${f.name || "…"} wallet`)}>
              <input id="walletName" className={input} value={f.walletName} onChange={ev("walletName")} />
            </Field>
            <Sel id="spendPolicy" label={T("Chính sách chi", "Spend policy")} value={f.spendPolicy} options={(["PLATFORM_TENANT", "CLIENT_CUSTOM"] as const).map((c) => [c, L(c)])} onChange={(v) => set({ spendPolicy: v as Form["spendPolicy"] })} />
            <Sel id="overspend" label={T("Khi vượt ngân sách", "On overspend")} value={f.overspend} options={(["HARD_BLOCK", "SOFT_WARN", "APPROVAL"] as const).map((c) => [c, L(c)])} onChange={(v) => set({ overspend: v as Form["overspend"] })} />
            <div />
            <Toggle id="requireAllocation" label={T("Bắt buộc phân bổ ngân sách cho chiến dịch", "Require budget allocation per campaign")} checked={f.requireAllocation} onChange={(v) => set({ requireAllocation: v })} />
            <Toggle id="reservation" label={T("Giữ chỗ ngân sách khi phát hành quà", "Reserve budget when issuing rewards")} checked={f.reservation} onChange={(v) => set({ reservation: v })} />
          </div>
        )}

        {step === 6 && (
          <div className="grid gap-5 md:grid-cols-2">
            <Section title="Client Admin" desc={T("Người quản trị tổ chức này trên LoyalCore.", "Who administers this organization on LoyalCore.")} />
            <div className="flex gap-2 md:col-span-2" role="radiogroup" aria-label={T("Cách gán quản trị", "Admin assignment")}>
              <Chip on={f.adminMode === "INVITE"} onClick={() => set({ adminMode: "INVITE" })}>{T("Mời người mới", "Invite new")}</Chip>
              <Chip on={f.adminMode === "EXISTING"} onClick={() => set({ adminMode: "EXISTING" })} disabled={!tenant?.tenantAdmins.length}>{T("Dùng Tenant Admin sẵn có", "Use an existing Tenant Admin")}</Chip>
            </div>
            {f.adminMode === "INVITE" ? (
              <div className="space-y-3 md:col-span-2">
                {f.admins.map((a, i) => (
                  <div key={i} className="grid gap-3 md:grid-cols-[1fr_1fr_auto]">
                    <input aria-label={T(`Họ tên admin ${i + 1}`, `Admin ${i + 1} name`)} className={input} placeholder={T("Họ tên", "Full name")} value={a.name}
                      onChange={(e) => set({ admins: f.admins.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)) })} />
                    <input aria-label={T(`Email admin ${i + 1}`, `Admin ${i + 1} email`)} type="email" className={input} placeholder="name@company.vn" value={a.email}
                      onChange={(e) => set({ admins: f.admins.map((x, j) => (j === i ? { ...x, email: e.target.value } : x)) })} />
                    <button type="button" className={btn.ghost} aria-label={T("Xoá", "Remove")} disabled={f.admins.length === 1}
                      onClick={() => set({ admins: f.admins.filter((_, j) => j !== i) })}><Trash2 size={15} aria-hidden /></button>
                  </div>
                ))}
                {f.admins.length < 10 && (
                  <button type="button" className={btn.ghost} onClick={() => set({ admins: [...f.admins, { name: "", email: "" }] })}>
                    <Plus size={15} aria-hidden /> {T("Thêm Client Admin", "Add Client Admin")}
                  </button>
                )}
                {shown("admins") && <p className="text-[12px] text-red-600" role="alert">{shown("admins")}</p>}
                <p className="text-[12px] text-muted">{T("Tài khoản tạo ở trạng thái Đã mời; email mời gửi sau khi client được duyệt.", "Accounts are created as Invited; invitation emails go out after approval.")}</p>
              </div>
            ) : (
              <Sel id="existingUserId" label="Tenant Admin" required err={shown("existingUserId")} value={f.existingUserId}
                options={[["", T("— Chọn —", "— Choose —")], ...(tenant?.tenantAdmins ?? []).map((u): [string, string] => [u.id, `${u.name} · ${u.email}`])]}
                onChange={(v) => set({ existingUserId: v })} />
            )}

            <Section title={T("Liên hệ chính", "Primary contact")} desc={T("Đầu mối nghiệp vụ phía khách hàng — dữ liệu cá nhân theo Nghị định 13/2023.", "Business point of contact — personal data under Decree 13/2023.")} />
            <Field label={T("Họ tên", "Name")} required htmlFor="contactName" error={shown("contactName")}>
              <input id="contactName" className={input} value={f.contactName} aria-invalid={!!shown("contactName")} onChange={ev("contactName")} />
            </Field>
            <Field label="Email" required htmlFor="contactEmail" error={shown("contactEmail")}>
              <input id="contactEmail" type="email" className={input} value={f.contactEmail} aria-invalid={!!shown("contactEmail")} onChange={ev("contactEmail")} />
            </Field>
            <Field label={T("Điện thoại", "Phone")} htmlFor="contactPhone" error={shown("contactPhone")} hint={optional}>
              <input id="contactPhone" className={input} value={f.contactPhone} aria-invalid={!!shown("contactPhone")} onChange={ev("contactPhone")} />
            </Field>
          </div>
        )}

        {step === 7 && (
          <div className="space-y-4">
            <dl className="grid gap-x-6 gap-y-3 rounded-2xl border border-line bg-white p-5 md:grid-cols-2">
              {[
                ["Tenant", tenant ? `${tenant.name} · ${tenant.code}` : "—"],
                ["Client", `${f.name} · ${code}`],
                [T("Loại hình", "Industry"), f.industry ? INDUSTRY_LABEL[f.industry][lang] : "—"],
                [T("Thị trường · Ngôn ngữ", "Markets · Languages"), `${f.markets.join(", ")} · ${f.locales.join(", ")}`],
                ...(f.industry === "BANKING" ? [[T("Hạng thẻ", "Product tiers"), f.productTiers.map((t) => t.name).join(", ") || "—"]] : []),
                [T("Pháp nhân", "Legal entity"), `${f.leName} · MST ${f.taxId}`],
                [T("Hợp đồng", "Contract"), `${f.contractNumber} · ${L(f.contractType)} · ${f.contractFrom} → ${f.contractTo || "—"}`],
                [T("Tài chính", "Finance"), `${L(f.billingMode)} · ${L(f.billingCycle)}${f.billingMode === "POSTPAID" ? ` · ${Number(f.creditLimit).toLocaleString()} ${f.currency}` : ""}`],
                [T("Mô hình vận hành", "Operating model"), `Client Self-Service · ${L(f.campaignApproval)}`],
                [T("Năng lực", "Capabilities"), f.capabilities.length ? f.capabilities.map(featureName).join(", ") : T("Chưa cấp", "None")],
                [T("Ví", "Wallet"), `${f.walletName || f.name + " wallet"} · ${L(f.overspend)}`],
                ["Client Admin", f.adminMode === "INVITE" ? f.admins.map((a) => a.email).join(", ") : tenant?.tenantAdmins.find((u) => u.id === f.existingUserId)?.email ?? "—"],
                [T("Liên hệ chính", "Primary contact"), `${f.contactName} · ${f.contactEmail}`],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[12px] text-muted">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="text-[12.5px] text-muted">
              {T("Vòng đời: Nháp → Chờ duyệt → Hoạt động. Người gửi duyệt không được tự duyệt (maker-checker).", "Lifecycle: Draft → Pending approval → Active. The submitter cannot approve their own request (maker-checker).")}
            </p>
          </div>
        )}

        <div className="mt-8 flex items-center justify-between border-t border-line pt-5">
          <Link href={draft ? `/clients/${draft.code}` : "/clients"} className={btn.ghost}>{T("Huỷ", "Cancel")}</Link>
          <div className="flex gap-2">
            {step > 0 && (
              <button type="button" className={btn.secondary} onClick={() => setStep(step - 1)} disabled={pending}>{T("Quay lại", "Back")}</button>
            )}
            <button type="button" className={btn.primary} onClick={next} disabled={pending}>
              {pending ? T("Đang xử lý…", "Working…") : step === LAST ? T("Gửi duyệt", "Submit for approval") : T("Tiếp tục", "Continue")}
            </button>
          </div>
        </div>
      </Card>

      <aside className="space-y-4">
        <Card title={T("Mức sẵn sàng", "Readiness")}>
          <div className="mb-3 flex items-center gap-3">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-line">
              <div className="h-full rounded-full bg-primary" style={{ width: `${ready.pct}%` }} />
            </div>
            <span className="text-[13px] font-semibold tabular-nums">{ready.pct}%</span>
          </div>
          <ul className="space-y-2 text-[13px]">
            {ready.items.map((i) => (
              <li key={i.key} className="flex items-center gap-2">
                {i.ok ? <CheckCircle2 size={15} className="text-green-600" aria-hidden /> : <Circle size={15} className="text-muted" aria-hidden />}
                <span className={i.ok ? "" : "text-muted"}>{i[lang]}</span>
              </li>
            ))}
          </ul>
        </Card>
        <div className="flex gap-3 rounded-[var(--radius-card)] border border-primary-200 bg-primary-50 p-4 text-[12.5px] text-primary-600">
          <ShieldCheck size={18} className="shrink-0" aria-hidden />
          {T("Mọi thao tác onboard / duyệt client được ghi vào nhật ký kiểm toán.", "Every client onboarding / approval is written to the audit log.")}
        </div>
      </aside>
    </div>
  );
}
