"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Check, CheckCircle2, Info, ShieldCheck } from "lucide-react";
import {
  CURRENCIES, FEATURES, MODULE_LABELS, PLANS, REGIONS, TRIAL_DAYS,
  codeFromName, planDefaultFeatures, type PlanCode,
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
};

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
  },
  "PROFESSIONAL",
);

// Trường nào thuộc bước nào — dùng để báo lỗi theo bước
const BY_STEP: string[][] = [["name", "code"], [], ["ent"], ["seats"], ["adminName", "adminEmail"], []];

export function CreateTenantWizard({ lang }: { lang: Lang }) {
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
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.adminEmail.trim())) e.adminEmail = MSG.adminEmail;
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

  if (done) {
    return (
      <Card>
        <div className="flex flex-col items-center gap-3 py-10 text-center">
          <CheckCircle2 size={48} className="text-green-600" aria-hidden />
          <h2 className="text-[22px] font-semibold">{T(`Đã kích hoạt ${f.name.trim()}`, `${f.name.trim()} activated`)}</h2>
          <p className="max-w-lg text-muted">
            {T(
              `Mã ${done.code} · gói ${plan.name} · trạng thái Dùng thử ${TRIAL_DAYS} ngày. Tài khoản quản trị ${f.adminEmail} đã được tạo ở trạng thái Đã mời.`,
              `Code ${done.code} · ${plan.name} plan · Trial for ${TRIAL_DAYS} days. Admin account ${f.adminEmail} created as Invited.`,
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
            <Field label={T("Tên tenant", "Tenant name")} required htmlFor="name" error={shown("name")} hint={T("Tên pháp lý hoặc tên hiển thị của tài khoản", "Legal or account display name")}>
              <input id="name" className={input} value={f.name} aria-invalid={!!shown("name")} onChange={(e) => { set({ name: e.target.value }); setTakenCode(null); }} autoFocus />
            </Field>
            <Field label={T("Mã tenant", "Tenant code")} required htmlFor="code" error={shown("code")} hint={T("Định danh ranh giới bảo mật — tự sinh từ tên, có thể sửa.", "Security boundary identifier — generated from the name, editable.")}>
              <input id="code" className={input + " font-mono"} value={code} aria-invalid={!!shown("code")} onChange={(e) => { set({ code: e.target.value.toUpperCase() }); setTakenCode(null); }} />
            </Field>
            <Field label={T("Khu vực", "Region")} htmlFor="region">
              <select id="region" className={input} value={f.region} onChange={(e) => set({ region: e.target.value as Form["region"] })}>
                {REGIONS.map((r) => <option key={r}>{r}</option>)}
              </select>
            </Field>
            <Field label={T("Tiền tệ mặc định", "Default currency")} htmlFor="currency">
              <select id="currency" className={input} value={f.currency} onChange={(e) => set({ currency: e.target.value as Form["currency"] })}>
                {CURRENCIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </Field>
            <Field label={T("Thương hiệu", "Brand")} htmlFor="brand" hint={T("Không bắt buộc — tên hiển thị white-label", "Optional — white-label display name")}>
              <input id="brand" className={input} value={f.brand} onChange={(e) => set({ brand: e.target.value })} />
            </Field>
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
                [T("Xác thực", "Authentication"), f.mfaRequired ? T("Bắt buộc MFA", "MFA required") : T("Mật khẩu", "Password")],
              ].map(([k, v, mono]) => (
                <div key={k as string}>
                  <dt className="text-[12px] text-muted">{k}</dt>
                  <dd className={cn("font-medium", mono && "font-mono")}>{v}</dd>
                </div>
              ))}
            </dl>
            <p className="text-[12.5px] text-muted">
              {T("Vòng đời: Tạo → Đăng ký gói → Cấp quyền → Cấu hình → Kích hoạt (bắt đầu ở trạng thái Dùng thử).", "Lifecycle: Create → Subscribe → Entitle → Configure → Activate (starts as Trial).")}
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

