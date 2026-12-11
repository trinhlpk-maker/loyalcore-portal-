"use client";

import { useRef, useState } from "react";
import type { TenantStatus } from "@prisma/client";
import { setTenantStatus } from "@/app/actions/tenants";
import { btn, input } from "@/components/ui";
import type { Lang } from "@/lib/i18n";

/** Tạm ngưng (bắt buộc nhập lý do, có xác nhận) / Kích hoạt lại tenant. */
export function StatusAction({ id, name, status, lang }: { id: string; name: string; status: TenantStatus; lang: Lang }) {
  const T = (vi: string, en: string) => (lang === "vi" ? vi : en);
  const dlg = useRef<HTMLDialogElement>(null);
  const [reason, setReason] = useState("");

  if (status === "TERMINATED") return null;

  if (status === "SUSPENDED") {
    return (
      <form action={setTenantStatus}>
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="to" value="ACTIVE" />
        <button className={btn.ghost + " text-primary"}>{T("Kích hoạt lại", "Reactivate")}</button>
      </form>
    );
  }

  return (
    <>
      <button type="button" className={btn.ghost} onClick={() => dlg.current?.showModal()}>
        {T("Tạm ngưng", "Suspend")}
      </button>
      <dialog
        ref={dlg}
        className="m-auto w-[440px] rounded-[var(--radius-card)] p-0 text-left backdrop:bg-ink/40 backdrop:backdrop-blur-sm"
        aria-labelledby={`sus-${id}`}
      >
        <form action={setTenantStatus} className="space-y-4 p-6" onSubmit={() => dlg.current?.close()}>
          <input type="hidden" name="id" value={id} />
          <input type="hidden" name="to" value="SUSPENDED" />
          <h3 id={`sus-${id}`} className="text-[17px] font-semibold">
            {T(`Tạm ngưng ${name}?`, `Suspend ${name}?`)}
          </h3>
          <p className="text-[13.5px] text-muted">
            {T(
              "Người dùng tenant sẽ không đăng nhập được và mọi chiến dịch, đổi quà bị dừng cho tới khi kích hoạt lại.",
              "Tenant users will be locked out and all campaigns and redemptions pause until reactivated.",
            )}
          </p>
          <label className="block space-y-1.5">
            <span className="text-[13px] font-medium">{T("Lý do", "Reason")} <span className="text-red-600">*</span></span>
            <input
              name="reason"
              required
              minLength={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className={input}
              placeholder={T("VD: Quá hạn thanh toán", "e.g. Payment overdue")}
            />
          </label>
          <div className="flex justify-end gap-2">
            <button type="button" className={btn.secondary} onClick={() => dlg.current?.close()}>
              {T("Huỷ", "Cancel")}
            </button>
            <button className={btn.primary + " bg-red-600 hover:bg-red-700"} disabled={reason.trim().length < 3}>
              {T("Tạm ngưng", "Suspend")}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
