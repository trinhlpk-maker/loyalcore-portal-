"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AlertTriangle, Check, CheckCircle2, Info, Plus, ShieldCheck, Trash2 } from "lucide-react";
import {
  ADMIN_MODES, BILLING_CYCLES, CLIENT_POLICIES, CURRENCIES, DATA_REGIONS, DATA_REGION_LABEL, DELEGATE_DAYS_DEFAULT,
  DELEGATION_SCOPES, FEATURES, LOCALES, MODULE_LABELS, ORG_TYPES, ORG_TYPE_LABEL, PLANS, REGIONS, RENEWAL_POLICIES,
  STRUCTURE_MODES, SUBSCRIPTION_TYPES, TIMEZONES, codeFromName, enumLabel, planDefaultFeatures, type PlanCode,
} from "@/lib/catalog";
import { createTenant, isTenantCodeTaken } from "@/app/actions/tenants";
import { Card, Field, btn, input } from "@/components/ui";
import { cn, fmtUsd } from "@/lib/format";
import type { Lang } from "@/lib/i18n";

type Form = {
  name: string;
  code: string; // rỗng = tự sinh từ tên
  brand: string;
  region: (typeof REGIONS)[number];
  currency: (typeof CURRENCIES)[number];
  plan: PlanCode;
  features: Record<string, boolean>;
  limits: Record<string, number>;
  seats: number;
  mfaRequired: boolean;
  adminName: string;
  adminEmail: string;
  // Danh tính tenant
  ownerOrganization: string;
  organizationType: (typeof ORG_TYPES)[number];
  dataRegion: (typeof DATA_REGIONS)[number];
  timezone: string;
  defaultLocale: string;
  contactEmail: string;
  contactPhone: string;
  workspaceDisplayName: string;
  // Mô hình vận hành
  structureMode: (typeof STRUCTURE_MODES)[number];
  administrationMode: (typeof ADMIN_MODES)[number];
  defaultClientPolicy: (typeof CLIENT_POLICIES)[number];
  defaultClientName: string;
  // Đăng ký gói
  subscriptionType: (typeof SUBSCRIPTION_TYPES)[number] | "";
  effectiveAt: string;
  expiresAt: string;
  renewalPolicy: (typeof RENEWAL_POLICIES)[number];
  billingCycle: (typeof BILLING_CYCLES)[number];
  subscriptionReference: string;
  commercialNotes: string;
  // Quản trị
  sendInvitation: boolean;
  extraAdmins: { name: string; email: string }[];
  delegateOperatorId: string;
  delegateScope: (typeof DELEGATION_SCOPES)[number];
  delegateDays: number;
};

export type Operator = { id: string; name: string; email: string };

const todayISO = () => new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 10);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function applyPlan(f: Form, plan: PlanCode): Form {
  const on = new Set(planDefaultFeatures(plan));
  const features: Record<string, boolean> = {};
  const limits: Record<string, number> = {};
  for (const d of FEATURES) {
    features[d.feature] = on.has(d.feature);
    if (d.defaultLimit) limits[d.feature] = d.defaultLimit;
  }
  return { ...f, plan, features, limits, seats: PLANS.find((p) => p.code === plan)!.defaultSeat };
}

const INITIAL: Form = applyPlan(
  {
    name: "", code: "", brand: "", region: "Asia / Ho Chi Minh", currency: "VND", plan: "PROFESSIONAL",
    features: {}, limits: {}, seats: 25, mfaRequired: true, adminName: "", adminEmail: "",
    ownerOrganization: "", organizationType: "SME", dataRegion: "VN_HCM", timezone: "Asia/Ho_Chi_Minh",
    defaultLocale: "vi-VN", contactEmail: "", contactPhone: "", workspaceDisplayName: "",
    structureMode: "SINGLE_CLIENT", administrationMode: "PARTNER_MANAGED",
    defaultClientPolicy: "AUTO_CREATE_DEFAULT_CLIENT", defaultClientName: "",
    subscriptionType: "", effectiveAt: todayISO(), expiresAt: "", renewalPolicy: "AUTO_RENEW",
    billingCycle: "MONTHLY", subscriptionReference: "", commercialNotes: "",
    sendInvitation: true, extraAdmins: [], delegateOperatorId: "", delegateScope: "ADMINISTER",
    delegateDays: DELEGATE_DAYS_DEFAULT,
  },
  "PROFESSIONAL",
);

// Trường nào thuộc bước nào — dùng để báo lỗi theo bước
const BY_STEP: string[][] = [
  ["name", "code", "ownerOrganization", "contactEmail"],
  ["subscriptionType", "effectiveAt", "expiresAt"],
  ["ent"],
  ["seats"],
  ["adminName", "adminEmail", "extraAdmins", "delegateOperatorId"],
  [],
];

// Ô chọn và tiêu đề nhóm — khai báo ngoài component để không bị tạo lại (giữ focus khi gõ)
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

export function CreateTenantWizard({ lang, operators }: { lang: Lang; operators: Operator[] }) {
  const T = (vi: string, en: string) => (lang === "vi" ? vi : en);
  const router = useRouter();
  const [f, setForm] = useState<Form>(INITIAL);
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
  const code = f.code || codeFromName(f.name);
  const enabledCount = Object.values(f.features).filter(Boolean).length;

  const MSG: Record<string, string> = {
    name: T("Nhập tên tenant (ít nhất 2 ký tự).", "Enter a tenant name (at least 2 characters)."),
    code: T("Mã tenant cần 3–40 ký tự.", "Tenant code needs 3–40 characters."),
    codeFormat: T("Mã chỉ gồm chữ in hoa, số và dấu gạch dưới.", "Code may only contain A–Z, 0–9 and underscores."),
    codeTaken: T("Mã này đã có tenant dùng — chọn mã khác.", "This code is already used by a tenant — choose another."),
    ent: T("Bật ít nhất một năng lực.", "Enable at least one capability."),
    seats: T("Số ghế phải lớn hơn 0.", "Seats must be greater than 0."),
    adminName: T("Nhập họ tên quản trị viên.", "Enter the admin full name."),
    adminEmail: T("Email chưa đúng định dạng.", "Enter a valid email."),
    adminEmailTaken: T("Email này đã có tài khoản trên nền tảng.", "This email already has an account on the platform."),
    ownerOrganization: T("Nhập tên tổ chức sở hữu.", "Enter the owner organization."),
    contactEmail: T("Email liên hệ chưa hợp lệ.", "Enter a valid business email."),
    subscriptionType: T("Chọn loại đăng ký.", "Choose a subscription type."),
    effectiveAt: T("Chọn ngày hiệu lực.", "Choose an effective date."),
    trialEnd: T("Gói dùng thử cần ngày kết thúc.", "A trial needs an end date."),
    endBeforeStart: T("Ngày kết thúc phải sau ngày hiệu lực.", "End date must be after the effective date."),
    extraAdmins: T("Hoàn thiện họ tên và email hợp lệ cho mọi quản trị viên bổ sung (không trùng nhau).", "Complete a name and a valid, unique email for every additional admin."),
    delegateOperator: T("Chọn operator LoyalCore được uỷ quyền.", "Choose the delegated LoyalCore operator."),
  };

  const errors = useMemo(() => {
    const e: Record<string, string> = {};
    if (f.name.trim().length < 2) e.name = MSG.name;
    if (code.length < 3 || code.length > 40) e.code = MSG.code;
    else if (!/^[A-Z0-9_]+$/.test(code)) e.code = MSG.codeFormat;
    else if (takenCode === code) e.code = MSG.codeTaken;
    if (enabledCount < 1) e.ent = MSG.ent;
    if (!(Number(f.seats) > 0)) e.seats = MSG.seats;
    if (f.adminName.trim().length < 2) e.adminName = MSG.adminName;
    if (!EMAIL_RE.test(f.adminEmail.trim())) e.adminEmail = MSG.adminEmail;
    if (f.ownerOrganization.trim().length < 2) e.ownerOrganization = MSG.ownerOrganization;
    if (!EMAIL_RE.test(f.contactEmail.trim())) e.contactEmail = MSG.contactEmail;
    if (!f.subscriptionType) e.subscriptionType = MSG.subscriptionType;
    if (!f.effectiveAt) e.effectiveAt = MSG.effectiveAt;
    if (f.subscriptionType === "TRIAL" && !f.expiresAt) e.expiresAt = MSG.trialEnd;
    else if (f.expiresAt && f.effectiveAt && f.expiresAt < f.effectiveAt) e.expiresAt = MSG.endBeforeStart;
    const emails = [f.adminEmail.trim().toLowerCase(), ...f.extraAdmins.map((a) => a.email.trim().toLowerCase())];
    if (f.extraAdmins.some((a) => a.name.trim().length < 2 || !EMAIL_RE.test(a.email.trim())) || new Set(emails).size !== emails.length)
      e.extraAdmins = MSG.extraAdmins;
    if (f.administrationMode === "URBOX_MANAGED" && !f.delegateOperatorId) e.delegateOperatorId = MSG.delegateOperator;
    for (const [k, v] of Object.entries(serverErr)) e[k] = MSG[v] ?? v;
    return e;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [f, code, enabledCount, takenCode, serverErr, lang]);

  const stepOk = (i: number) => BY_STEP[i].every((k) => !errors[k]);
  const shown = (k: string) => {
    const i = BY_STEP.findIndex((a) => a.includes(k));
    return tried[i] || serverErr[k] ? errors[k] : undefined;
  };

  const titles = [T("Tenant", "Tenant"), T("Gói", "Plan"), T("Quyền", "Entitlements"), T("Hạn mức", "Limits"), T("Quản trị", "Admin"), T("Kích hoạt", "Activate")];
  const plan = PLANS.find((p) => p.code === f.plan)!;
  const price = (p: (typeof PLANS)[number]) => (p.priceUsd == null ? T("Theo thoả thuận", "Bespoke") : fmtUsd(p.priceUsd) + T("/tháng", "/mo"));

  const next = () => {
    if (!stepOk(step)) {
      setTried((t) => ({ ...t, [step]: true }));
      return;
    }
    if (step === 0) {
      // Kiểm mã trùng trên server trước khi sang bước 2
      start(async () => {
        const taken = await isTenantCodeTaken(code);
        if (taken) {
          setTakenCode(code);
          setTried((t) => ({ ...t, 0: true }));
        } else setStep(1);
      });
      return;
    }
    if (step < 5) return setStep(step + 1);

    start(async () => {
      const res = await createTenant({
        name: f.name, code, brand: f.brand, region: f.region, currency: f.currency, plan: f.plan,
        features: FEATURES.filter((d) => f.features[d.feature]).map((d) => d.feature),
        limits: f.limits, seats: Number(f.seats), mfaRequired: f.mfaRequired,
        adminName: f.adminName, adminEmail: f.adminEmail,
        ownerOrganization: f.ownerOrganization, organizationType: f.organizationType, dataRegion: f.dataRegion,
        timezone: f.timezone, defaultLocale: f.defaultLocale, contactEmail: f.contactEmail,
        contactPhone: f.contactPhone, workspaceDisplayName: f.workspaceDisplayName,
        structureMode: f.structureMode, administrationMode: f.administrationMode,
        defaultClientPolicy: f.defaultClientPolicy, defaultClientName: f.defaultClientName,
        subscriptionType: f.subscriptionType as (typeof SUBSCRIPTION_TYPES)[number],
        effectiveAt: f.effectiveAt, expiresAt: f.expiresAt, renewalPolicy: f.renewalPolicy,
        billingCycle: f.subscriptionType === "PAID" ? f.billingCycle : undefined,
        subscriptionReference: f.subscriptionReference, commercialNotes: f.commercialNotes,
        sendInvitation: f.sendInvitation, extraAdmins: f.extraAdmins,
        delegateOperatorId: f.administrationMode === "URBOX_MANAGED" ? f.delegateOperatorId : "",
        delegateScope: f.delegateScope, delegateDays: Number(f.delegateDays) || DELEGATE_DAYS_DEFAULT,
      });
      if (res.ok) {
        setDone({ code: res.data!.code });
        router.refresh();
      } else if (res.fields) {
        setServerErr(res.fields);
        const firstBad = BY_STEP.findIndex((a) => a.some((k) => res.fields![k]));
        if (firstBad >= 0) {
          if (res.fields.code === "codeTaken") setTakenCode(code);
          setTried((t) => ({ ...t, [firstBad]: true }));
          setStep(firstBad);
        }
      }
    });
  };

  const optional = T("Không bắt buộc", "Optional");
  const ev = (k: keyof Form) => (e: { target: { value: string } }) => set({ [k]: e.target.value } as Partial<Form>);
  const opts = <V extends string>(vs: readonly V[]): [string, string][] => vs.map((v) => [v, enumLabel(v, lang)]);
  const isTrial = f.subscriptionType === "TRIAL";
  const showDefaultClient = f.defaultClientPolicy === "AUTO_CREATE_DEFAULT_CLIENT";
  const op = operators.find((o) => o.id === f.delegateOperatorId);

  if (done) {
    return (
      <Card>
        <div className="flex flex-col items-center gap-3 py-10 text-center">
          <CheckCircle2 size={48} className="text-green-600" aria-hidden />
          <h2 className="text-[22px] font-semibold">{T(`Đã kích hoạt ${f.name.trim()}`, `${f.name.trim()} activated`)}</h2>
          <p className="max-w-lg text-muted">
            {T(
              `Mã ${done.code} · gói ${plan.name} · ${isTrial ? `Dùng thử đến ${f.expiresAt}` : `${enumLabel(f.subscriptionType, "vi")} từ ${f.effectiveAt}`}. ${1 + f.extraAdmins.length} tài khoản quản trị đã được tạo ở trạng thái Đã mời.`,
              `Code ${done.code} · ${plan.name} plan · ${isTrial ? `Trial until ${f.expiresAt}` : `${enumLabel(f.subscriptionType, "en")} from ${f.effectiveAt}`}. ${1 + f.extraAdmins.length} admin account(s) created as Invited.`,
            )}
          </p>
          <div className="mt-2 flex gap-2">
            <Link href={`/tenants/${done.code}`} className={btn.primary}>{T("Xem tenant", "View tenant")}</Link>
            <Link href="/tenants" className={btn.secondary}>{T("Về danh sách", "Back to list")}</Link>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
      <Card>
        {/* Stepper */}
        <ol className="mb-6 grid grid-cols-6 gap-2" aria-label={T("Các bước", "Steps")}>
          {titles.map((t, i) => {
            const isErr = tried[i] && !stepOk(i) && i === step;
            return (
              <li key={t} className="flex flex-col gap-2" aria-current={i === step ? "step" : undefined}>
                <span className={cn("h-1.5 rounded-full", i < step ? "bg-primary" : i === step ? (isErr ? "bg-red-500" : "bg-primary/60") : "bg-line")} />
                <span className={cn("flex items-center gap-1.5 text-[12.5px]", i === step ? "font-semibold text-ink" : "text-muted")}>
                  {i < step ? <Check size={13} className="text-primary" aria-hidden /> : <span className="tabular-nums">{i + 1}.</span>}
                  {t}
                </span>
              </li>
            );
          })}
        </ol>

        <div className="mb-5 text-[12px] font-medium uppercase tracking-wider text-muted">
          {T("Bước ", "Step ")}{step + 1} / 6 · {titles[step]}
        </div>

        {step === 0 && (
          <div className="grid gap-5 md:grid-cols-2">
            <Section title={T("Tenant", "Tenant")} />
            <Field label={T("Tên tenant", "Tenant name")} required htmlFor="name" error={shown("name")} hint={T("Tên pháp lý hoặc tên hiển thị của tài khoản", "Legal or account display name")}>
              <input id="name" className={input} value={f.name} aria-invalid={!!shown("name")} onChange={(e) => { set({ name: e.target.value }); setTakenCode(null); }} autoFocus />
            </Field>
            <Field label={T("Mã tenant", "Tenant code")} required htmlFor="code" error={shown("code")} hint={T("Định danh ranh giới bảo mật — tự sinh từ tên, không đổi sau khi cấp.", "Security boundary identifier — generated from the name, immutable after provisioning.")}>
              <input id="code" className={input + " font-mono"} value={code} aria-invalid={!!shown("code")} onChange={(e) => { set({ code: e.target.value.toUpperCase() }); setTakenCode(null); }} />
            </Field>
            <Sel id="region" label={T("Khu vực", "Region")} value={f.region} options={REGIONS.map((r) => [r, r])} onChange={(v) => set({ region: v as Form["region"] })} />
            <Sel id="currency" label={T("Tiền tệ mặc định", "Default currency")} value={f.currency} options={CURRENCIES.map((c) => [c, c])} onChange={(v) => set({ currency: v as Form["currency"] })} />
            <Field label={T("Thương hiệu", "Brand")} htmlFor="brand" hint={T("Không bắt buộc — tên hiển thị white-label", "Optional — white-label display name")}>
              <input id="brand" className={input} value={f.brand} onChange={ev("brand")} />
            </Field>

            <Section title={T("Danh tính tenant", "Tenant identity")} desc={T("Tổ chức sở hữu tài khoản SaaS và nơi lưu trữ dữ liệu.", "The organization that owns the SaaS account and where its data lives.")} />
            <Field label={T("Tổ chức sở hữu", "Owner organization")} required htmlFor="ownerOrganization" error={shown("ownerOrganization")}>
              <input id="ownerOrganization" className={input} placeholder="ABC Coffee Co., Ltd." value={f.ownerOrganization} aria-invalid={!!shown("ownerOrganization")} onChange={ev("ownerOrganization")} />
            </Field>
            <Sel id="organizationType" label={T("Loại tổ chức", "Organization type")} value={f.organizationType} options={ORG_TYPES.map((o) => [o, ORG_TYPE_LABEL[o][lang]])} onChange={(v) => set({ organizationType: v as Form["organizationType"] })} />
            <Sel id="dataRegion" label={T("Vùng lưu trữ dữ liệu", "Data region")} required value={f.dataRegion} options={DATA_REGIONS.map((r) => [r, DATA_REGION_LABEL[r][lang]])} onChange={(v) => set({ dataRegion: v as Form["dataRegion"] })} />
            <Sel id="timezone" label={T("Múi giờ mặc định", "Default timezone")} required value={f.timezone} options={TIMEZONES} onChange={(v) => set({ timezone: v })} />
            {f.dataRegion === "AP_SOUTHEAST_1" && (
              <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-[13px] text-amber-900 md:col-span-2" role="note">
                <AlertTriangle size={18} className="shrink-0" aria-hidden />
                <div>
                  {T(
                    "Dữ liệu cá nhân lưu ngoài Việt Nam: theo Nghị định 13/2023/NĐ-CP cần hồ sơ đánh giá tác động chuyển dữ liệu ra nước ngoài. Xác nhận với Legal và điều khoản hợp đồng trước khi kích hoạt.",
                    "Personal data stored outside Vietnam: Decree 13/2023/ND-CP requires a cross-border transfer impact assessment. Confirm with Legal and the contract terms before activation.",
                  )}
                </div>
              </div>
            )}
            <Sel id="defaultLocale" label={T("Ngôn ngữ mặc định", "Default language")} required value={f.defaultLocale} options={LOCALES} onChange={(v) => set({ defaultLocale: v })} />
            <Field label={T("Tên hiển thị workspace", "Workspace display name")} htmlFor="workspaceDisplayName" hint={T("Không bắt buộc — không phải nhận diện thương hiệu", "Optional — not a brand identity")}>
              <input id="workspaceDisplayName" className={input} value={f.workspaceDisplayName} onChange={ev("workspaceDisplayName")} />
            </Field>
            <Field label={T("Email liên hệ doanh nghiệp", "Business contact email")} required htmlFor="contactEmail" error={shown("contactEmail")}>
              <input id="contactEmail" type="email" className={input} placeholder="contact@company.vn" value={f.contactEmail} aria-invalid={!!shown("contactEmail")} onChange={ev("contactEmail")} />
            </Field>
            <Field label={T("SĐT liên hệ doanh nghiệp", "Business contact phone")} htmlFor="contactPhone" hint={optional}>
              <input id="contactPhone" type="tel" className={input} value={f.contactPhone} onChange={ev("contactPhone")} />
            </Field>

            <Section title={T("Mô hình vận hành", "Operating model")} desc={T("Cách tenant tổ chức client và ai quản trị hằng ngày.", "How the tenant structures clients and who administers it day to day.")} />
            <Sel
              id="structureMode"
              label={T("Cấu trúc tenant", "Tenant structure")}
              value={f.structureMode}
              options={opts(STRUCTURE_MODES)}
              onChange={(v) => set({ structureMode: v as Form["structureMode"], defaultClientPolicy: v === "SINGLE_CLIENT" ? "AUTO_CREATE_DEFAULT_CLIENT" : "MANUAL_CLIENT_CREATION" })}
            />
            <Sel id="administrationMode" label={T("Mô hình quản trị", "Administration model")} value={f.administrationMode} options={opts(ADMIN_MODES)} onChange={(v) => set({ administrationMode: v as Form["administrationMode"] })} />
            <Sel
              id="defaultClientPolicy"
              label={T("Cấp phát tổ chức", "Client provisioning")}
              value={f.defaultClientPolicy}
              options={f.structureMode === "SINGLE_CLIENT" ? opts(["AUTO_CREATE_DEFAULT_CLIENT"] as const) : opts(["MANUAL_CLIENT_CREATION", "AUTO_CREATE_DEFAULT_CLIENT"] as const)}
              onChange={(v) => set({ defaultClientPolicy: v as Form["defaultClientPolicy"] })}
            />
            {showDefaultClient && (
              <Field label={T("Tên Default Client", "Default Client name")} htmlFor="defaultClientName" hint={T("Để trống = dùng tên tổ chức sở hữu", "Leave blank to use the owner organization")}>
                <input id="defaultClientName" className={input} placeholder={f.ownerOrganization || f.name} value={f.defaultClientName} onChange={ev("defaultClientName")} />
              </Field>
            )}
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <p className="text-muted">{T("Gói quyết định quyền và hạn mức mặc định ở các bước sau.", "The plan sets entitlement and limit defaults for the next steps.")}</p>
            <div className="grid gap-3 md:grid-cols-2" role="radiogroup" aria-label={T("Gói", "Plan")}>
              {PLANS.map((p) => {
                const on = p.code === f.plan;
                return (
                  <button
                    key={p.code}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => setForm((x) => applyPlan(x, p.code))}
                    className={cn("rounded-2xl border p-4 text-left transition", on ? "border-primary bg-primary-50 ring-2 ring-primary/20" : "border-line bg-white hover:border-primary-200")}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[15px] font-semibold">{p.name}</span>
                      {on && <Check size={16} className="text-primary" aria-hidden />}
                    </div>
                    <div className="mt-0.5 text-[13px] text-muted">{lang === "vi" ? p.taglineVi : p.tagline}</div>
                    <div className="mt-3 text-[15px] font-semibold text-primary">{price(p)}</div>
                    <div className="mt-1 text-[12px] text-muted">
                      {planDefaultFeatures(p.code).length} {T("năng lực mặc định", "default capabilities")} · {p.defaultSeat} {T("ghế", "seats")}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="grid gap-5 pt-2 md:grid-cols-2">
              <Section title={T("Đăng ký gói", "Subscription")} desc={T("Thông tin hợp đồng thương mại của gói đã chọn.", "Commercial terms of the selected plan.")} />
              <Sel
                id="subscriptionType"
                label={T("Loại đăng ký", "Subscription type")}
                required
                err={shown("subscriptionType")}
                value={f.subscriptionType}
                options={[["", T("Chọn", "Select")], ...opts(SUBSCRIPTION_TYPES)]}
                onChange={(v) => set({ subscriptionType: v as Form["subscriptionType"] })}
              />
              <Sel id="renewalPolicy" label={T("Chính sách gia hạn", "Renewal policy")} value={f.renewalPolicy} options={opts(RENEWAL_POLICIES)} onChange={(v) => set({ renewalPolicy: v as Form["renewalPolicy"] })} />
              <Field label={T("Ngày hiệu lực", "Effective date")} required htmlFor="effectiveAt" error={shown("effectiveAt")}>
                <input id="effectiveAt" type="date" className={input} value={f.effectiveAt} aria-invalid={!!shown("effectiveAt")} onChange={ev("effectiveAt")} />
              </Field>
              <Field label={T("Ngày kết thúc", "End date")} required={isTrial} htmlFor="expiresAt" error={shown("expiresAt")} hint={isTrial ? undefined : T("Không bắt buộc — để trống nếu không thời hạn", "Optional — leave blank for open-ended")}>
                <input id="expiresAt" type="date" className={input} value={f.expiresAt} min={f.effectiveAt} aria-invalid={!!shown("expiresAt")} onChange={ev("expiresAt")} />
              </Field>
              {f.subscriptionType === "PAID" && (
                <Sel id="billingCycle" label={T("Chu kỳ thanh toán", "Billing cycle")} value={f.billingCycle} options={opts(BILLING_CYCLES)} onChange={(v) => set({ billingCycle: v as Form["billingCycle"] })} />
              )}
              <Field label={T("Mã tham chiếu đăng ký", "Subscription reference")} htmlFor="subscriptionReference" hint={optional}>
                <input id="subscriptionReference" className={input + " font-mono"} placeholder="CTR-2026-001" value={f.subscriptionReference} onChange={ev("subscriptionReference")} />
              </Field>
              <div className="md:col-span-2">
                <Field label={T("Ghi chú thương mại", "Commercial notes")} htmlFor="commercialNotes" hint={optional}>
                  <textarea id="commercialNotes" rows={3} className={input + " h-auto py-2.5"} value={f.commercialNotes} onChange={ev("commercialNotes")} />
                </Field>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <p className="text-muted">
              {T(`Gói ${plan.name} · đang bật ${enabledCount}/${FEATURES.length} năng lực — bật / tắt theo hợp đồng đã ký.`, `${plan.name} plan · ${enabledCount}/${FEATURES.length} on — adjust to the signed contract.`)}
            </p>
            {shown("ent") && <p className="text-[13px] text-red-600" role="alert">{shown("ent")}</p>}
            <div className="grid gap-2 md:grid-cols-2">
              {FEATURES.map((d) => {
                const on = !!f.features[d.feature];
                return (
                  <label key={d.feature} className={cn("flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3", on ? "border-primary-200 bg-primary-50/60" : "border-line bg-white")}>
                    <span>
                      <span className="block font-medium">{lang === "vi" ? d.vi : d.en}</span>
                      <span className="block font-mono text-[11px] text-muted">{d.feature} · {MODULE_LABELS[d.module][lang]}</span>
                    </span>
                    <input
                      type="checkbox"
                      role="switch"
                      className="h-5 w-9 cursor-pointer appearance-none rounded-full bg-line transition before:block before:h-4 before:w-4 before:translate-x-0.5 before:rounded-full before:bg-white before:shadow before:transition checked:bg-primary checked:before:translate-x-[18px]"
                      checked={on}
                      onChange={() => set({ features: { ...f.features, [d.feature]: !on } })}
                    />
                  </label>
                );
              })}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <p className="text-muted">{T("Quyền = tính năng + cấu hình + hạn mức. Hạn mức được áp khi chạy.", "Entitlement = feature + configuration + limit. Limits are enforced at runtime.")}</p>
            <div className="grid gap-5 md:grid-cols-2">
              <Field label={T("Số ghế người dùng", "User seats")} required htmlFor="seats" error={shown("seats")}>
                <input id="seats" type="number" min={1} className={input} value={f.seats} aria-invalid={!!shown("seats")} onChange={(e) => set({ seats: Number(e.target.value) })} />
              </Field>
              {FEATURES.filter((d) => d.defaultLimit && f.features[d.feature]).map((d) => (
                <Field key={d.feature} label={lang === "vi" ? d.vi : d.en} htmlFor={"lim-" + d.feature} hint={d.limitLabel}>
                  <input
                    id={"lim-" + d.feature}
                    type="number"
                    min={0}
                    className={input}
                    value={f.limits[d.feature] ?? d.defaultLimit}
                    onChange={(e) => set({ limits: { ...f.limits, [d.feature]: Number(e.target.value) } })}
                  />
                </Field>
              ))}
            </div>
            <label className="flex items-center gap-3">
              <input type="checkbox" className="h-4 w-4 accent-primary" checked={f.mfaRequired} onChange={() => set({ mfaRequired: !f.mfaRequired })} />
              <span>{T("Bắt buộc MFA cho người dùng tenant", "Require MFA for tenant users")}</span>
            </label>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-5">
            <p className="text-muted">{T("Danh tính đầu tiên của tenant — nhận vai Quản trị tenant khi kích hoạt.", "The first tenant-scoped identity — receives the Tenant Admin role on activation.")}</p>
            <div className="grid gap-5 md:grid-cols-2">
              <Field label={T("Họ tên quản trị viên", "Admin full name")} required htmlFor="adminName" error={shown("adminName")}>
                <input id="adminName" className={input} value={f.adminName} aria-invalid={!!shown("adminName")} onChange={(e) => set({ adminName: e.target.value })} />
              </Field>
              <Field label={T("Email quản trị viên", "Admin email")} required htmlFor="adminEmail" error={shown("adminEmail")}>
                <input id="adminEmail" type="email" className={input} value={f.adminEmail} aria-invalid={!!shown("adminEmail")} onChange={(e) => set({ adminEmail: e.target.value })} />
              </Field>
            </div>
            <div className="flex gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-[13px] text-blue-800">
              <Info size={18} className="shrink-0" aria-hidden />
              <div>
                <div className="font-medium">{T("Vai Quản trị tenant: *.read, *.manage, user.invite", "Tenant Admin role: *.read, *.manage, user.invite")}</div>
                <div>{T("Không bật được tính năng mà tenant chưa mua.", "Cannot enable features the tenant has not purchased.")}</div>
              </div>
            </div>

            <div className="space-y-3 border-t border-line pt-5">
              <div className="flex items-center justify-between">
                <h3 className="text-[15px] font-semibold">{T("Quản trị viên bổ sung", "Additional admins")}</h3>
                <button
                  type="button"
                  className={btn.ghost + " text-primary"}
                  disabled={f.extraAdmins.length >= 10}
                  onClick={() => set({ extraAdmins: [...f.extraAdmins, { name: "", email: "" }] })}
                >
                  <Plus size={15} aria-hidden /> {T("Thêm quản trị viên", "Add admin")}
                </button>
              </div>
              {shown("extraAdmins") && <p className="text-[13px] text-red-600" role="alert">{shown("extraAdmins")}</p>}
              {f.extraAdmins.length === 0 && <p className="text-[13px] text-muted">{T("Không bắt buộc — mỗi quản trị viên chiếm một ghế.", "Optional — each admin uses one seat.")}</p>}
              {f.extraAdmins.map((a, i) => {
                const upd = (k: "name" | "email", v: string) => set({ extraAdmins: f.extraAdmins.map((x, j) => (j === i ? { ...x, [k]: v } : x)) });
                return (
                  <div key={i} className="grid items-end gap-3 rounded-xl border border-line bg-white p-3 md:grid-cols-[1fr_1fr_auto]">
                    <Field label={T(`Họ tên (QTV ${i + 2})`, `Full name (admin ${i + 2})`)} htmlFor={`ea-name-${i}`}>
                      <input id={`ea-name-${i}`} className={input} value={a.name} onChange={(e) => upd("name", e.target.value)} />
                    </Field>
                    <Field label="Email" htmlFor={`ea-email-${i}`}>
                      <input id={`ea-email-${i}`} type="email" className={input} placeholder="ten@congty.vn" value={a.email} onChange={(e) => upd("email", e.target.value)} />
                    </Field>
                    <button type="button" className={btn.ghost + " text-red-600"} aria-label={T("Xoá", "Remove")} onClick={() => set({ extraAdmins: f.extraAdmins.filter((_, j) => j !== i) })}>
                      <Trash2 size={16} aria-hidden />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="grid gap-5 border-t border-line pt-5 md:grid-cols-2">
              <Section title={T("Truy cập & uỷ quyền", "Access & delegation")} />
              <Sel
                id="sendInvitation"
                label={T("Gửi lời mời", "Send invitation")}
                value={f.sendInvitation ? "true" : "false"}
                options={[["true", T("Có", "Yes")], ["false", T("Không", "No")]]}
                onChange={(v) => set({ sendInvitation: v === "true" })}
                hint={T("Email mời thật sẽ bật khi tích hợp dịch vụ email (Phase 2).", "Real invitation emails ship with the email integration (Phase 2).")}
              />
              {f.administrationMode === "URBOX_MANAGED" ? (
                <>
                  <Sel
                    id="delegateOperatorId"
                    label={T("Operator LoyalCore được uỷ quyền", "Delegated LoyalCore operator")}
                    required
                    err={shown("delegateOperatorId")}
                    value={f.delegateOperatorId}
                    options={[["", T("Chọn", "Select")], ...operators.map((o): [string, string] => [o.id, `${o.name} · ${o.email}`])]}
                    onChange={(v) => set({ delegateOperatorId: v })}
                  />
                  <Sel id="delegateScope" label={T("Phạm vi uỷ quyền", "Delegation scope")} value={f.delegateScope} options={opts(DELEGATION_SCOPES)} onChange={(v) => set({ delegateScope: v as Form["delegateScope"] })} />
                  <Field label={T("Số ngày", "Days")} htmlFor="delegateDays" hint={T("Uỷ quyền tự hết hạn sau số ngày này", "Delegation expires after this many days")}>
                    <input id="delegateDays" type="number" min={1} max={365} className={input} value={f.delegateDays} onChange={(e) => set({ delegateDays: Number(e.target.value) })} />
                  </Field>
                </>
              ) : (
                <p className="self-end pb-2 text-[13px] text-muted">
                  {T("Partner-managed: tenant tự quản trị, không cần uỷ quyền cho LoyalCore.", "Partner-managed: the tenant administers itself; no LoyalCore delegation needed.")}
                </p>
              )}
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-4">
            <p className="text-muted">{T("Kiểm tra lại bản ghi trước khi kích hoạt.", "Review the control-plane record before activation.")}</p>
            <dl className="grid gap-x-6 gap-y-3 rounded-2xl border border-line bg-white p-5 md:grid-cols-2">
              {[
                ["Tenant", f.name || "—"],
                [T("Mã", "Code"), code, true],
                [T("Gói", "Plan"), `${plan.name} · ${price(plan)}`],
                [T("Khu vực", "Region"), `${f.region} · ${f.currency}`],
                [T("Ghế", "Seats"), String(f.seats)],
                [T("Quyền", "Entitlements"), `${enabledCount} ${T("đang bật", "enabled")}`],
                [T("Quản trị viên", "Admin"), `${f.adminName} · ${f.adminEmail}`],
                [T("Quản trị viên bổ sung", "Additional admins"), f.extraAdmins.length ? f.extraAdmins.map((a) => a.email).join(", ") : "—"],
                [T("Xác thực", "Authentication"), f.mfaRequired ? T("Bắt buộc MFA", "MFA required") : T("Mật khẩu", "Password")],
                [T("Tổ chức sở hữu", "Owner organization"), `${f.ownerOrganization || "—"} · ${ORG_TYPE_LABEL[f.organizationType][lang]}`],
                [T("Vùng dữ liệu", "Data region"), DATA_REGION_LABEL[f.dataRegion][lang]],
                [T("Múi giờ · Ngôn ngữ", "Timezone · Language"), `${TIMEZONES.find((z) => z[0] === f.timezone)?.[1] ?? f.timezone} · ${f.defaultLocale}`],
                [T("Liên hệ doanh nghiệp", "Business contact"), f.contactEmail + (f.contactPhone ? " · " + f.contactPhone : "")],
                [T("Cấu trúc · Quản trị", "Structure · Administration"), `${enumLabel(f.structureMode, lang)} · ${enumLabel(f.administrationMode, lang)}`],
                [T("Tổ chức mặc định", "Default client"), showDefaultClient ? (f.defaultClientName || f.ownerOrganization || "—") : "—"],
                [T("Đăng ký", "Subscription"), `${enumLabel(f.subscriptionType, lang)} · ${f.effectiveAt} → ${f.expiresAt || T("không thời hạn", "open")} · ${enumLabel(f.renewalPolicy, lang)}${f.subscriptionType === "PAID" ? " · " + enumLabel(f.billingCycle, lang) : ""}`],
                [T("Mã tham chiếu", "Reference"), f.subscriptionReference || "—", !!f.subscriptionReference],
                ...(f.administrationMode === "URBOX_MANAGED"
                  ? [[T("Uỷ quyền", "Delegation"), `${op ? op.name : "—"} · ${enumLabel(f.delegateScope, lang)} · ${f.delegateDays} ${T("ngày", "days")}`] as [string, string]]
                  : []),
              ].map(([k, v, mono]) => (
                <div key={k as string}>
                  <dt className="text-[12px] text-muted">{k}</dt>
                  <dd className={cn("font-medium", mono && "font-mono")}>{v}</dd>
                </div>
              ))}
            </dl>
            <p className="text-[12.5px] text-muted">
              {T(
                `Vòng đời: Tạo → Đăng ký gói → Cấp quyền → Cấu hình → Kích hoạt. Trạng thái sau kích hoạt: ${isTrial ? "Dùng thử" : "Hoạt động"}.`,
                `Lifecycle: Create → Subscribe → Entitle → Configure → Activate. Status after activation: ${isTrial ? "Trial" : "Active"}.`,
              )}
            </p>
          </div>
        )}

        <div className="mt-8 flex items-center justify-between border-t border-line pt-5">
          <Link href="/tenants" className={btn.ghost}>{T("Huỷ", "Cancel")}</Link>
          <div className="flex gap-2">
            {step > 0 && (
              <button type="button" className={btn.secondary} onClick={() => setStep(step - 1)} disabled={pending}>
                {T("Quay lại", "Back")}
              </button>
            )}
            <button type="button" className={btn.primary} onClick={next} disabled={pending}>
              {pending ? T("Đang xử lý…", "Working…") : step === 5 ? T("Kích hoạt tenant", "Activate tenant") : T("Tiếp tục", "Continue")}
            </button>
          </div>
        </div>
      </Card>

      {/* Tóm tắt bên phải */}
      <aside className="space-y-4">
        <Card title={T("Bản ghi tenant", "Tenant record")}>
          <dl className="space-y-3 text-[13px]">
            <div><dt className="text-muted">Tenant</dt><dd className="font-medium">{f.name || "—"}</dd></div>
            <div><dt className="text-muted">{T("Mã", "Code")}</dt><dd className="font-mono">{code || "—"}</dd></div>
            <div><dt className="text-muted">{T("Gói", "Plan")}</dt><dd className="font-medium">{plan.name}</dd></div>
            <div><dt className="text-muted">{T("Quyền", "Entitlements")}</dt><dd>{enabledCount}/{FEATURES.length}</dd></div>
            <div><dt className="text-muted">{T("Ghế", "Seats")}</dt><dd>{f.seats}</dd></div>
          </dl>
        </Card>
        <div className="flex gap-3 rounded-[var(--radius-card)] border border-primary-200 bg-primary-50 p-4 text-[12.5px] text-primary-600">
          <ShieldCheck size={18} className="shrink-0" aria-hidden />
          {T("Mọi thao tác tạo/sửa tenant được ghi vào nhật ký kiểm toán.", "Every tenant create/change is written to the audit log.")}
        </div>
      </aside>
    </div>
  );
}

