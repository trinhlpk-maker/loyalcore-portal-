"use client";

import { useRef, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ClientStatus } from "@prisma/client";
import { changeClientStatus } from "@/app/actions/clients";
import { btn, input } from "@/components/ui";
import type { Lang } from "@/lib/i18n";

type Action = "APPROVE" | "REJECT" | "SUSPEND" | "REACTIVATE" | "DEACTIVATE";

/** Thao tác vòng đời client: Duyệt / Trả về / Tạm ngưng / Kích hoạt lại / Ngừng hoạt động. */
export function ClientLifecycle({ id, code, name, status, canApprove, blockers, lang }: {
  id: string; code: string; name: string; status: ClientStatus; canApprove: boolean; blockers: number; lang: Lang;
}) {
  const T = (vi: string, en: string) => (lang === "vi" ? vi : en);
  const router = useRouter();
  const dlg = useRef<HTMLDialogElement>(null);
  const [act, setAct] = useState<Action | null>(null);
  const [reason, setReason] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const ERR: Record<string, string> = {
    makerChecker: T("Bạn là người gửi duyệt — cần một Platform Admin khác duyệt (maker-checker).", "You submitted this request — another Platform Admin must approve it (maker-checker)."),
    tenantSuspended: T("Tenant đang tạm ngưng — kích hoạt lại tenant trước.", "The tenant is suspended — reactivate the tenant first."),
    reason: T("Nhập lý do (ít nhất 5 ký tự).", "Enter a reason (at least 5 characters)."),
    transition: T("Trạng thái đã thay đổi — tải lại trang.", "The status has changed — reload the page."),
    notFound: T("Không tìm thấy client.", "Client not found."),
  };

  const META: Record<Action, { label: string; title: string; desc: string; needReason: boolean; danger: boolean }> = {
    APPROVE: { label: T("Duyệt", "Approve"), title: T(`Duyệt ${name}?`, `Approve ${name}?`), desc: T("Client chuyển sang Hoạt động; Client Admin có thể đăng nhập khi nhận lời mời.", "The client becomes Active; Client Admins can sign in once invited."), needReason: false, danger: false },
    REJECT: { label: T("Trả về", "Return"), title: T(`Trả ${name} về nháp?`, `Return ${name} to draft?`), desc: T("Người onboard sẽ thấy lý do và chỉnh sửa rồi gửi lại.", "The submitter will see the reason, fix and resubmit."), needReason: true, danger: true },
    SUSPEND: { label: T("Tạm ngưng", "Suspend"), title: T(`Tạm ngưng ${name}?`, `Suspend ${name}?`), desc: T("Chiến dịch và đổi quà của client bị dừng cho tới khi kích hoạt lại.", "The client's campaigns and redemptions pause until reactivated."), needReason: true, danger: true },
    REACTIVATE: { label: T("Kích hoạt lại", "Reactivate"), title: T(`Kích hoạt lại ${name}?`, `Reactivate ${name}?`), desc: "", needReason: false, danger: false },
    DEACTIVATE: { label: T("Ngừng hoạt động", "Deactivate"), title: T(`Ngừng hoạt động ${name}?`, `Deactivate ${name}?`), desc: T("Client không còn chiếm hạn mức của tenant. Dữ liệu và nhật ký được giữ lại.", "The client no longer counts toward the tenant limit. Data and audit history are kept."), needReason: true, danger: true },
  };

  const open = (a: Action) => {
    setAct(a);
    setReason("");
    setErr(null);
    dlg.current?.showModal();
  };
  const run = () =>
    act &&
    start(async () => {
      const r = await changeClientStatus(id, act, reason);
      if (r.ok) {
        dlg.current?.close();
        router.refresh();
      } else setErr(ERR[r.error] ?? r.error);
    });

  const actions: Action[] =
    status === "PENDING_APPROVAL" ? ["REJECT", "APPROVE"]
      : status === "ACTIVE" ? ["DEACTIVATE", "SUSPEND"]
        : status === "SUSPENDED" ? ["DEACTIVATE", "REACTIVATE"]
          : status === "DRAFT" ? ["DEACTIVATE"] : [];
  const m = act ? META[act] : null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {status === "DRAFT" && (
        <Link href={`/clients/new?draft=${code}`} className={btn.primary}>{T("Hoàn thiện onboarding", "Continue onboarding")}</Link>
      )}
      {actions.map((a) => (
        <button key={a} type="button" onClick={() => open(a)}
          className={a === "APPROVE" || a === "REACTIVATE" ? btn.primary : META[a].danger ? btn.danger : btn.ghost}
          title={a === "APPROVE" && !canApprove ? ERR.makerChecker : undefined}>
          {META[a].label}
        </button>
      ))}
      <dialog ref={dlg} className="m-auto w-[460px] rounded-[var(--radius-card)] p-0 text-left backdrop:bg-ink/40 backdrop:backdrop-blur-sm" aria-labelledby={`cl-${id}`}>
        {m && (
          <div className="space-y-4 p-6">
            <h3 id={`cl-${id}`} className="text-[17px] font-semibold">{m.title}</h3>
            {m.desc && <p className="text-[13.5px] text-muted">{m.desc}</p>}
            {act === "APPROVE" && blockers > 0 && (
              <p className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[13px] text-amber-900">
                {T(`Còn ${blockers} mục sẵn sàng chưa đạt — kiểm tra trước khi duyệt.`, `${blockers} readiness item(s) still open — review before approving.`)}
              </p>
            )}
            {m.needReason && (
              <label className="block space-y-1.5">
                <span className="text-[13px] font-medium">{T("Lý do", "Reason")} <span className="text-red-600">*</span></span>
                <input autoFocus value={reason} onChange={(e) => setReason(e.target.value)} className={input} />
              </label>
            )}
            {err && <p className="text-[13px] text-red-600" role="alert">{err}</p>}
            <div className="flex justify-end gap-2">
              <button type="button" className={btn.secondary} onClick={() => dlg.current?.close()}>{T("Huỷ", "Cancel")}</button>
              <button type="button" onClick={run} disabled={pending || (m.needReason && reason.trim().length < 5)}
                className={btn.primary + (m.danger ? " bg-red-600 hover:bg-red-700" : "")}>
                {pending ? T("Đang xử lý…", "Working…") : m.label}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
