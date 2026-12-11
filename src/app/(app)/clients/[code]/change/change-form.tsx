"use client";

import { useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertTriangle, Lock, Plus, Trash2 } from "lucide-react";
import { FEATURES, TIMEZONES } from "@/lib/catalog";
import {
  BUSINESS_ROLES, CAPABILITY_GROUPS, CLIENT_LOCALES, CONTRACT_TYPES, MARKETS, PERMISSIONS, clientLabel,
} from "@/lib/client-catalog";
import { SECTION_LABEL, diffSection, sameState, validateSection, type Section, type SectionState } from "@/lib/client-change";
import { requestClientChange } from "@/app/actions/client-changes";
import { Card, Field, btn, input } from "@/components/ui";
import { Chip, Sel, Toggle, toggle } from "@/components/form";
import { DiffTable } from "../diff-table";
import { cn } from "@/lib/format";
import type { Lang } from "@/lib/i18n";

type Any = SectionState[Section];
type Ctx = {
  lang: Lang; T: (vi: string, en: string) => string; err: (k: string) => string | undefined;
  industry: string | null; currency: string; legalEntities: { id: string; name: string }[]; tenantFeatures: string[];
};
type EditorProps<S extends Section> = { v: SectionState[S]; set: (v: SectionState[S]) => void; ctx: Ctx };

const today = () => new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 10);
const at = <X,>(xs: X[], i: number, patch: Partial<X>) => xs.map((x, j) => (j === i ? { ...x, ...patch } : x));

function RowErr({ msg }: { msg?: string }) {
  return msg ? <p className="text-[12px] text-red-600" role="alert">{msg}</p> : null;
}
function NewTag({ T }: { T: Ctx["T"] }) {
  return <span className="rounded-full bg-green-50 px-2 py-0.5 text-[11px] font-medium text-green-700">{T("Mới", "New")}</span>;
}

// ── Editors theo nhóm ──────────────────────────────────────────────────────
function ProfileEditor({ v, set, ctx }: EditorProps<"PROFILE">) {
  const { T, lang, err } = ctx;
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <Field label={T("Tên tổ chức", "Organization name")} required htmlFor="name" error={err("name")}>
        <input id="name" className={input} value={v.name} onChange={(e) => set({ ...v, name: e.target.value })} />
      </Field>
      <Sel id="timezone" label={T("Múi giờ", "Timezone")} value={v.timezone} options={TIMEZONES} onChange={(x) => set({ ...v, timezone: x })} />
      <Field label={T("Thị trường", "Markets")} required error={err("markets")}>
        <div className="flex flex-wrap gap-2">{MARKETS.map(([m, l]) => <Chip key={m} on={v.markets.includes(m)} onClick={() => set({ ...v, markets: toggle(v.markets, m) })}>{l[lang]}</Chip>)}</div>
      </Field>
      <Field label={T("Ngôn ngữ", "Languages")} required error={err("locales")}>
        <div className="flex flex-wrap gap-2">{CLIENT_LOCALES.map((l) => <Chip key={l} on={v.locales.includes(l)} onClick={() => set({ ...v, locales: toggle(v.locales, l) as typeof v.locales })}>{l}</Chip>)}</div>
      </Field>
      <div className="md:col-span-2">
        <Field label={T("Vai trò nghiệp vụ", "Business roles")}>
          <div className="flex flex-wrap gap-2">{BUSINESS_ROLES.map((r) => <Chip key={r} on={v.businessRoles.includes(r)} onClick={() => set({ ...v, businessRoles: toggle(v.businessRoles, r) as typeof v.businessRoles })}>{r}</Chip>)}</div>
        </Field>
      </div>
      {ctx.industry === "BANKING" && (
        <div className="space-y-3 md:col-span-2">
          <div className="text-[13px] font-medium">{T("Hạng thẻ & BIN", "Product tiers & BINs")}</div>
          {v.productTiers.map((t, i) => (
            <div key={i} className="grid gap-3 md:grid-cols-[1fr_2fr_auto]">
              <input aria-label={T(`Tên hạng ${i + 1}`, `Tier ${i + 1} name`)} className={input} value={t.name} onChange={(e) => set({ ...v, productTiers: at(v.productTiers, i, { name: e.target.value }) })} />
              <input aria-label={T(`BIN hạng ${i + 1}`, `Tier ${i + 1} BINs`)} className={input + " font-mono"} value={t.bins} onChange={(e) => set({ ...v, productTiers: at(v.productTiers, i, { bins: e.target.value }) })} />
              <button type="button" className={btn.ghost} aria-label={T("Xoá hạng", "Remove tier")} onClick={() => set({ ...v, productTiers: v.productTiers.filter((_, j) => j !== i) })}><Trash2 size={15} aria-hidden /></button>
            </div>
          ))}
          <button type="button" className={btn.ghost} onClick={() => set({ ...v, productTiers: [...v.productTiers, { name: "", bins: "" }] })}><Plus size={15} aria-hidden /> {T("Thêm hạng thẻ", "Add tier")}</button>
          <RowErr msg={err("productTiers")} />
        </div>
      )}
      <p className="text-[12px] text-muted md:col-span-2">{T("Mã client, tenant, loại hình và tiền tệ không đổi sau khi duyệt.", "Client code, tenant, industry and currency are fixed after approval.")}</p>
    </div>
  );
}

function LegalEditor({ v, set, ctx }: EditorProps<"LEGAL">) {
  const { T, err } = ctx;
  const es = v.entities;
  return (
    <div className="space-y-4">
      {es.map((e, i) => (
        <div key={e.id ?? `n${i}`} className="grid gap-3 rounded-2xl border border-line bg-white p-4 md:grid-cols-2">
          <div className="flex items-center gap-2 text-[13px] font-semibold md:col-span-2">
            {T("Pháp nhân", "Legal entity")} {i + 1} {!e.id && <NewTag T={T} />}
            {!e.id && <button type="button" className={btn.ghost + " ml-auto"} onClick={() => set({ entities: es.filter((_, j) => j !== i) })}><Trash2 size={15} aria-hidden /> {T("Bỏ", "Remove")}</button>}
          </div>
          <Field label={T("Tên pháp nhân", "Legal name")} required htmlFor={`le-name-${i}`} error={err(`entities.${i}.name`)}>
            <input id={`le-name-${i}`} className={input} value={e.name} onChange={(x) => set({ entities: at(es, i, { name: x.target.value }) })} />
          </Field>
          <Field label={T("Mã số thuế", "Tax ID")} required htmlFor={`le-tax-${i}`} error={err(`entities.${i}.taxId`)}>
            <input id={`le-tax-${i}`} className={input + " font-mono"} value={e.taxId} onChange={(x) => set({ entities: at(es, i, { taxId: x.target.value }) })} />
          </Field>
          <Field label={T("Địa chỉ đăng ký", "Registered address")} required htmlFor={`le-reg-${i}`} error={err(`entities.${i}.regAddress`)}>
            <input id={`le-reg-${i}`} className={input} value={e.regAddress} onChange={(x) => set({ entities: at(es, i, { regAddress: x.target.value }) })} />
          </Field>
          <Field label={T("Địa chỉ hoá đơn", "Billing address")} htmlFor={`le-bill-${i}`}>
            <input id={`le-bill-${i}`} className={input} value={e.billingAddress} onChange={(x) => set({ entities: at(es, i, { billingAddress: x.target.value }) })} />
          </Field>
        </div>
      ))}
      <button type="button" className={btn.ghost} onClick={() => set({ entities: [...es, { name: "", taxId: "", regAddress: "", billingAddress: "" }] })}><Plus size={15} aria-hidden /> {T("Thêm pháp nhân", "Add legal entity")}</button>
      <RowErr msg={err("entities")} />
      <p className="text-[12px] text-muted">{T("Pháp nhân đã duyệt không xoá được (gắn với hợp đồng và hoá đơn) — chỉ sửa thông tin.", "Approved legal entities cannot be removed (linked to contracts and invoices) — edit only.")}</p>
    </div>
  );
}

function ContractsEditor({ v, set, ctx }: EditorProps<"CONTRACTS">) {
  const { T, err, lang } = ctx;
  const cs = v.contracts;
  const les: [string, string][] = [["", "—"], ...ctx.legalEntities.map((e): [string, string] => [e.id, e.name])];
  return (
    <div className="space-y-4">
      {cs.map((k, i) => (
        <div key={k.id ?? `n${i}`} className="grid gap-3 rounded-2xl border border-line bg-white p-4 md:grid-cols-3">
          <div className="flex items-center gap-2 text-[13px] font-semibold md:col-span-3">
            <span className="font-mono">{k.number || T("Hợp đồng mới", "New contract")}</span> {!k.id && <NewTag T={T} />}
            {!k.id && <button type="button" className={btn.ghost + " ml-auto"} onClick={() => set({ contracts: cs.filter((_, j) => j !== i) })}><Trash2 size={15} aria-hidden /> {T("Bỏ", "Remove")}</button>}
          </div>
          <Field label={T("Số hợp đồng", "Number")} required htmlFor={`ct-no-${i}`} error={err(`contracts.${i}.number`)}>
            <input id={`ct-no-${i}`} className={input + " font-mono"} value={k.number} onChange={(x) => set({ contracts: at(cs, i, { number: x.target.value }) })} />
          </Field>
          <Sel id={`ct-type-${i}`} label={T("Loại", "Type")} value={k.type} options={CONTRACT_TYPES.map((c) => [c, clientLabel(c, lang)])} onChange={(x) => set({ contracts: at(cs, i, { type: x as typeof k.type }) })} />
          <Sel id={`ct-le-${i}`} label={T("Pháp nhân", "Legal entity")} value={k.legalEntityId} options={les} err={err(`contracts.${i}.legalEntityId`)} onChange={(x) => set({ contracts: at(cs, i, { legalEntityId: x }) })} />
          <Field label={T("Hiệu lực từ", "Effective from")} required htmlFor={`ct-from-${i}`} error={err(`contracts.${i}.effectiveFrom`)}>
            <input id={`ct-from-${i}`} type="date" className={input} value={k.effectiveFrom} onChange={(x) => set({ contracts: at(cs, i, { effectiveFrom: x.target.value }) })} />
          </Field>
          <Field label={T("Hết hạn", "Expires")} htmlFor={`ct-to-${i}`} error={err(`contracts.${i}.expiresAt`)} hint={T("Gia hạn / chấm dứt: đổi ngày này", "Renew / terminate: change this date")}>
            <input id={`ct-to-${i}`} type="date" className={input} value={k.expiresAt} onChange={(x) => set({ contracts: at(cs, i, { expiresAt: x.target.value }) })} />
          </Field>
          <Field label={T("Tài liệu", "Document")} htmlFor={`ct-doc-${i}`}>
            <input id={`ct-doc-${i}`} className={input} value={k.documentName} onChange={(x) => set({ contracts: at(cs, i, { documentName: x.target.value }) })} />
          </Field>
        </div>
      ))}
      <button type="button" className={btn.ghost} onClick={() => set({ contracts: [...cs, { number: "", type: "ORDER_FORM", legalEntityId: ctx.legalEntities[0]?.id ?? "", effectiveFrom: today(), expiresAt: "", documentName: "" }] })}>
        <Plus size={15} aria-hidden /> {T("Thêm hợp đồng / phụ lục", "Add contract / addendum")}
      </button>
      <RowErr msg={err("contracts")} />
      <p className="text-[12px] text-muted">{T("Hợp đồng là hồ sơ pháp lý: không xoá. Để chấm dứt, đặt ngày hết hạn.", "Contracts are legal records: no deletion. To terminate, set an expiry date.")}</p>
    </div>
  );
}

function ContactsEditor({ v, set, ctx }: EditorProps<"CONTACTS">) {
  const { T, err, lang } = ctx;
  const cs = v.contacts;
  return (
    <div className="space-y-3">
      {cs.map((x, i) => (
        <div key={x.id ?? `n${i}`} className="space-y-1">
          <div className="grid gap-3 md:grid-cols-[180px_1fr_1fr_160px_auto]">
            <select aria-label={T(`Loại liên hệ ${i + 1}`, `Contact ${i + 1} type`)} className={input} value={x.type} onChange={(e) => set({ contacts: at(cs, i, { type: e.target.value as typeof x.type }) })}>
              {(["PRIMARY", "FINANCE", "TECHNICAL", "SETTLEMENT"] as const).map((t) => <option key={t} value={t}>{clientLabel(t, lang)}</option>)}
            </select>
            <input aria-label={T(`Họ tên liên hệ ${i + 1}`, `Contact ${i + 1} name`)} className={input} placeholder={T("Họ tên", "Name")} value={x.name} onChange={(e) => set({ contacts: at(cs, i, { name: e.target.value }) })} />
            <input aria-label={T(`Email liên hệ ${i + 1}`, `Contact ${i + 1} email`)} type="email" className={input} placeholder="Email" value={x.email} onChange={(e) => set({ contacts: at(cs, i, { email: e.target.value }) })} />
            <input aria-label={T(`Điện thoại liên hệ ${i + 1}`, `Contact ${i + 1} phone`)} className={input} placeholder={T("Điện thoại", "Phone")} value={x.phone} onChange={(e) => set({ contacts: at(cs, i, { phone: e.target.value }) })} />
            <button type="button" className={btn.ghost} aria-label={T("Xoá liên hệ", "Remove contact")} onClick={() => set({ contacts: cs.filter((_, j) => j !== i) })}><Trash2 size={15} aria-hidden /></button>
          </div>
          <RowErr msg={err(`contacts.${i}.name`) ?? err(`contacts.${i}.email`) ?? err(`contacts.${i}.phone`)} />
        </div>
      ))}
      <button type="button" className={btn.ghost} onClick={() => set({ contacts: [...cs, { type: "FINANCE", name: "", email: "", phone: "" }] })}><Plus size={15} aria-hidden /> {T("Thêm liên hệ", "Add contact")}</button>
      <RowErr msg={err("contacts")} />
      <p className="text-[12px] text-muted">{T("Dữ liệu cá nhân theo Nghị định 13/2023 — chỉ nhập đầu mối công việc.", "Personal data under Decree 13/2023 — business contacts only.")}</p>
    </div>
  );
}

function FinanceEditor({ v, set, ctx }: EditorProps<"FINANCE">) {
  const { T, err, lang } = ctx;
  const L = (x: string) => clientLabel(x, lang);
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="flex gap-2 md:col-span-2" role="radiogroup" aria-label={T("Phương thức thanh toán", "Billing mode")}>
        {(["PREPAID", "POSTPAID"] as const).map((m) => (
          <Chip key={m} on={v.billingMode === m} onClick={() => set({ ...v, billingMode: m, billingCycle: m === "PREPAID" ? "PER_FUNDING" : v.billingCycle === "PER_FUNDING" ? "MONTHLY" : v.billingCycle, creditLimit: m === "PREPAID" ? null : v.creditLimit })}>{L(m)}</Chip>
        ))}
      </div>
      {v.billingMode === "POSTPAID" && (
        <Field label={T(`Hạn mức tín dụng (${ctx.currency})`, `Credit limit (${ctx.currency})`)} required htmlFor="creditLimit" error={err("creditLimit")}>
          <input id="creditLimit" type="number" min={0} step={1000000} className={input} value={v.creditLimit ?? ""} onChange={(e) => set({ ...v, creditLimit: e.target.value ? Number(e.target.value) : null })} />
        </Field>
      )}
      <Sel id="billingCycle" label={T("Chu kỳ đối soát", "Billing cycle")} err={err("billingCycle")} value={v.billingCycle}
        options={(v.billingMode === "PREPAID" ? ["PER_FUNDING"] : ["MONTHLY", "QUARTERLY"]).map((c) => [c, L(c)])} onChange={(x) => set({ ...v, billingCycle: x as typeof v.billingCycle })} />
      <Field label={T("Hiệu lực tài chính từ", "Finance effective from")} htmlFor="financeFrom" error={err("financeFrom")}>
        <input id="financeFrom" type="date" className={input} value={v.financeFrom} onChange={(e) => set({ ...v, financeFrom: e.target.value })} />
      </Field>
      <Field label={T("Tên ví", "Wallet name")} htmlFor="walletName">
        <input id="walletName" className={input} value={v.walletName} onChange={(e) => set({ ...v, walletName: e.target.value })} />
      </Field>
      <Sel id="spendPolicy" label={T("Chính sách chi", "Spend policy")} value={v.spendPolicy} options={(["PLATFORM_TENANT", "CLIENT_CUSTOM"] as const).map((c) => [c, L(c)])} onChange={(x) => set({ ...v, spendPolicy: x as typeof v.spendPolicy })} />
      <Sel id="overspend" label={T("Khi vượt ngân sách", "On overspend")} value={v.overspend} options={(["HARD_BLOCK", "SOFT_WARN", "APPROVAL"] as const).map((c) => [c, L(c)])} onChange={(x) => set({ ...v, overspend: x as typeof v.overspend })} />
      <Toggle id="requireAllocation" label={T("Bắt buộc phân bổ ngân sách cho chiến dịch", "Require budget allocation per campaign")} checked={v.requireAllocation} onChange={(x) => set({ ...v, requireAllocation: x })} />
      <Toggle id="reservation" label={T("Giữ chỗ ngân sách khi phát hành quà", "Reserve budget when issuing rewards")} checked={v.reservation} onChange={(x) => set({ ...v, reservation: x })} />
    </div>
  );
}

function CapabilitiesEditor({ v, set, ctx }: EditorProps<"CAPABILITIES">) {
  const { T, err, lang } = ctx;
  const have = new Set(ctx.tenantFeatures);
  return (
    <div className="space-y-5">
      <RowErr msg={err("capabilities")} />
      <div className="grid gap-3 md:grid-cols-2">
        {CAPABILITY_GROUPS.map((g) => (
          <div key={g.en} className="rounded-2xl border border-line bg-white p-4">
            <div className="mb-2 font-semibold">{g[lang]}</div>
            {g.features.map((f) => (
              <label key={f} className={cn("flex items-center gap-2 py-0.5 text-[13.5px]", !have.has(f) && "text-muted")}>
                <input type="checkbox" className="h-4 w-4 accent-[var(--color-primary)]" disabled={!have.has(f) && !v.capabilities.includes(f)}
                  checked={v.capabilities.includes(f)} onChange={() => set({ ...v, capabilities: toggle(v.capabilities, f) as typeof v.capabilities })} />
                {FEATURES.find((x) => x.feature === f)?.[lang] ?? f}
                {!have.has(f) && <Lock size={12} aria-label={T("Tenant chưa có", "Not enabled for tenant")} />}
              </label>
            ))}
          </div>
        ))}
      </div>
      <div className="grid gap-2 md:grid-cols-2">
        {PERMISSIONS.map(([k, label]) => (
          <Toggle key={k} id={`perm-${k}`} label={label} checked={!!v.permissions[k]} onChange={(x) => set({ ...v, permissions: { ...v.permissions, [k]: x } })} />
        ))}
      </div>
      <div className="max-w-sm">
        <Sel id="campaignApproval" label={T("Duyệt chiến dịch", "Campaign approval")} value={v.campaignApproval}
          options={(["REQUIRED", "INHERIT", "NONE"] as const).map((c) => [c, clientLabel(c, lang)])} onChange={(x) => set({ ...v, campaignApproval: x as typeof v.campaignApproval })} />
      </div>
    </div>
  );
}

function AdminsEditor({ v, set, ctx }: EditorProps<"ADMINS">) {
  const { T, err } = ctx;
  const as = v.admins;
  return (
    <div className="space-y-3">
      {as.map((a, i) => (
        <div key={a.id ?? `n${i}`} className="space-y-1">
          <div className="grid items-center gap-3 md:grid-cols-[1fr_1fr_auto]">
            <input aria-label={T(`Họ tên admin ${i + 1}`, `Admin ${i + 1} name`)} className={input} value={a.name} onChange={(e) => set({ admins: at(as, i, { name: e.target.value }) })} />
            <div className="flex items-center gap-2">
              <input aria-label={T(`Email admin ${i + 1}`, `Admin ${i + 1} email`)} type="email" className={input} value={a.email} readOnly={!!a.id}
                title={a.id ? T("Email là định danh đăng nhập — không đổi. Gỡ và mời email mới.", "Email is the sign-in identity — remove and invite a new one instead.") : undefined}
                onChange={(e) => set({ admins: at(as, i, { email: e.target.value }) })} />
              {!a.id && <NewTag T={T} />}
            </div>
            <button type="button" className={btn.ghost} aria-label={T("Gỡ quyền", "Remove")} onClick={() => set({ admins: as.filter((_, j) => j !== i) })}><Trash2 size={15} aria-hidden /></button>
          </div>
          <RowErr msg={err(`admins.${i}.name`) ?? err(`admins.${i}.email`)} />
        </div>
      ))}
      {as.length < 10 && <button type="button" className={btn.ghost} onClick={() => set({ admins: [...as, { name: "", email: "" }] })}><Plus size={15} aria-hidden /> {T("Mời Client Admin", "Invite Client Admin")}</button>}
      <RowErr msg={err("admins")} />
      <p className="text-[12px] text-muted">{T("Gỡ quyền = vô hiệu hoá tài khoản (giữ lịch sử). Email không đổi được — gỡ và mời email mới.", "Removing disables the account (history kept). Emails can't change — remove and invite a new one.")}</p>
    </div>
  );
}

const EDITORS: { [S in Section]: (p: EditorProps<S>) => React.ReactElement } = {
  PROFILE: ProfileEditor, LEGAL: LegalEditor, CONTRACTS: ContractsEditor, CONTACTS: ContactsEditor,
  FINANCE: FinanceEditor, CAPABILITIES: CapabilitiesEditor, ADMINS: AdminsEditor,
};

export function ChangeForm({ lang, clientCode, clientName, section, industry, currency, initial, legalEntities, tenantFeatures, hasTenantAdmin }: {
  lang: Lang; clientCode: string; clientName: string; section: Section; industry: string | null; currency: string; initial: Any;
  legalEntities: { id: string; name: string }[]; tenantFeatures: string[]; hasTenantAdmin: boolean;
}) {
  const T = (vi: string, en: string) => (lang === "vi" ? vi : en);
  const router = useRouter();
  const [v, setV] = useState<Any>(initial);
  const [reason, setReason] = useState("");
  const [tried, setTried] = useState(false);
  const [serverErr, setServerErr] = useState<Record<string, string>>({});
  const [topErr, setTopErr] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const MSG: Record<string, string> = {
    name: T("Nhập tên (ít nhất 2 ký tự).", "Enter a name (at least 2 characters)."),
    markets: T("Chọn ít nhất một thị trường.", "Choose at least one market."),
    locales: T("Chọn ít nhất một ngôn ngữ.", "Choose at least one language."),
    tiers: T("Ngân hàng cần ít nhất một hạng thẻ, mỗi hạng có tên và BIN hợp lệ (6–8 số hoặc dải).", "Banks need at least one tier, each with a name and valid BINs (6–8 digits or a range)."),
    leName: T("Nhập tên pháp nhân.", "Enter the legal name."),
    taxId: T("Mã số thuế gồm 10–14 chữ số.", "Tax ID must be 10–14 digits."),
    regAddress: T("Nhập địa chỉ đăng ký.", "Enter the registered address."),
    leMin: T("Cần ít nhất một pháp nhân.", "At least one legal entity is required."),
    noDelete: T("Không được xoá bản ghi đã duyệt.", "Approved records cannot be removed."),
    contractNumber: T("Nhập số hợp đồng.", "Enter the contract number."),
    contractMin: T("Cần ít nhất một hợp đồng.", "At least one contract is required."),
    dupContract: T("Số hợp đồng bị trùng.", "Duplicate contract number."),
    date: T("Chọn ngày hợp lệ.", "Choose a valid date."),
    endBeforeStart: T("Ngày hết hạn phải sau ngày hiệu lực.", "Expiry must be after the effective date."),
    legalEntity: T("Pháp nhân không hợp lệ (pháp nhân mới phải duyệt trước).", "Invalid legal entity (new entities must be approved first)."),
    contactName: T("Nhập họ tên cho mọi liên hệ.", "Enter a name for every contact."),
    email: T("Email chưa đúng định dạng.", "Enter a valid email."),
    phone: T("Số điện thoại cần ít nhất 9 chữ số.", "Phone needs at least 9 digits."),
    onePrimary: T("Cần đúng một Liên hệ chính.", "Exactly one primary contact is required."),
    creditLimit: T("Trả sau cần hạn mức tín dụng lớn hơn 0.", "Postpaid needs a credit limit above 0."),
    cycle: T("Chu kỳ không khớp phương thức thanh toán.", "Cycle doesn't match the billing mode."),
    notEntitled: T("Có năng lực tenant chưa được cấp — bỏ chọn trước khi gửi.", "Some capabilities are not enabled for the tenant — untick them first."),
    adminName: T("Nhập họ tên cho mọi Client Admin.", "Enter a name for every Client Admin."),
    dupAdmin: T("Email Client Admin bị trùng.", "Duplicate Client Admin email."),
    admins: T("Cần ít nhất một Client Admin.", "At least one Client Admin is required."),
    adminEmailTaken: T("Email này đã có tài khoản trên nền tảng.", "This email already has an account on the platform."),
    emailImmutable: T("Không đổi được email của admin đã có.", "Existing admin emails cannot change."),
    foreign: T("Dữ liệu không thuộc client này — tải lại trang.", "Data doesn't belong to this client — reload the page."),
    reason: T("Nhập lý do thay đổi (ít nhất 5 ký tự).", "Enter a reason (at least 5 characters)."),
  };
  const TOP: Record<string, string> = {
    noChange: T("Chưa có thay đổi nào so với dữ liệu hiện tại.", "Nothing changed compared to the current data."),
    pendingExists: T("Nhóm này vừa có yêu cầu chờ duyệt khác — xem tab Yêu cầu thay đổi.", "This group already has a pending request — see the Change requests tab."),
    notEditable: T("Client không còn ở trạng thái cho phép sửa.", "The client is no longer editable."),
  };

  const ctxBase = { industry, beforeIds: [], legalEntityIds: legalEntities.map((e) => e.id), tenantFeatures, hasTenantAdmin };
  const errors = useMemo(() => {
    // beforeIds rỗng ở trình duyệt: form không cho xoá mục đã duyệt; server kiểm lại đầy đủ
    const e: Record<string, string> = {};
    for (const [k, code] of Object.entries(validateSection(section, v, ctxBase).errors)) {
      const field = k.split(".").pop()!;
      e[k] = MSG[code] ?? MSG[field] ?? code;
    }
    if (reason.trim().length < 5) e.reason = MSG.reason;
    for (const [k, code] of Object.entries(serverErr)) e[k] = MSG[code] ?? code;
    return e;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [v, reason, serverErr, lang]);
  const err = (k: string) => (tried || serverErr[k] ? errors[k] : undefined);

  const changed = !sameState(section, initial, v);
  const names = Object.fromEntries(legalEntities.map((e) => [e.id, e.name]));
  const diff = changed ? diffSection(section, initial, v, lang, names) : [];

  const update = (x: Any) => {
    setV(x);
    setServerErr({});
    setTopErr(null);
  };
  const submit = () => {
    setTried(true);
    if (!changed) return setTopErr(TOP.noChange);
    if (Object.keys(errors).length) return;
    start(async () => {
      const r = await requestClientChange(clientCode, section, v, reason);
      if (r.ok) {
        router.push(`/clients/${clientCode}?tab=changes`);
        router.refresh();
      } else if (r.fields) setServerErr(r.fields);
      else setTopErr(TOP[r.error] ?? r.error);
    });
  };

  const Editor = EDITORS[section] as (p: EditorProps<Section>) => React.ReactElement;
  const ctx: Ctx = { lang, T, err, industry, currency, legalEntities, tenantFeatures };
  const high = SECTION_LABEL[section].risk === "high";

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
      <Card title={`${clientName} · ${SECTION_LABEL[section][lang]}`}>
        <Editor v={v} set={update} ctx={ctx} />
      </Card>
      <aside className="space-y-4">
        <Card title={T("Thay đổi sẽ gửi duyệt", "Changes to submit")}>
          {diff.length ? <DiffTable rows={diff} lang={lang} /> : <p className="text-[13px] text-muted">{T("Chưa có thay đổi.", "No changes yet.")}</p>}
          <div className="mt-5 space-y-1.5">
            <label htmlFor="reason" className="block text-[13px] font-medium">{T("Lý do thay đổi", "Reason for change")} <span className="text-red-600" aria-hidden>*</span></label>
            <textarea id="reason" rows={3} className={input + " h-auto py-2"} value={reason} onChange={(e) => setReason(e.target.value)}
              placeholder={T("VD: Phụ lục HĐ số 02 ký ngày 10/12", "e.g. Addendum 02 signed on 10 Dec")} />
            <RowErr msg={err("reason")} />
          </div>
          {high && (
            <div className="mt-4 flex gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-[12.5px] text-amber-900" role="note">
              <AlertTriangle size={16} className="shrink-0" aria-hidden />
              {section === "FINANCE"
                ? T("Thay đổi tài chính ảnh hưởng đối soát và rủi ro tín dụng — người duyệt nên đối chiếu với Finance và hợp đồng.", "Finance changes affect reconciliation and credit risk — the approver should check with Finance and the contract.")
                : T("Nhóm dữ liệu nhạy cảm (pháp lý / truy cập) — người duyệt nên đối chiếu chứng từ.", "Sensitive data (legal / access) — the approver should check supporting documents.")}
            </div>
          )}
          {topErr && <p className="mt-3 text-[13px] text-red-600" role="alert">{topErr}</p>}
          <div className="mt-5 flex justify-end gap-2">
            <Link href={`/clients/${clientCode}`} className={btn.ghost}>{T("Huỷ", "Cancel")}</Link>
            <button type="button" className={btn.primary} onClick={submit} disabled={pending}>{pending ? T("Đang gửi…", "Submitting…") : T("Gửi duyệt", "Submit for approval")}</button>
          </div>
        </Card>
      </aside>
    </div>
  );
}
