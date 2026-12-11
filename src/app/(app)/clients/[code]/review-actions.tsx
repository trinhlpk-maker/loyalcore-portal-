"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { cancelClientChange, reviewClientChange } from "@/app/actions/client-changes";
import { btn, input } from "@/components/ui";
import type { Lang } from "@/lib/i18n";

/** Duyệt / từ chối (người khác) hoặc huỷ (người tạo) một yêu cầu thay đổi. */
export function ReviewActions({ id, mine, lang }: { id: string; mine: boolean; lang: Lang }) {
  const T = (vi: string, en: string) => (lang === "vi" ? vi : en);
  const router = useRouter();
  const dlg = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState<"APPROVE" | "REJECT">("APPROVE");
  const [note, setNote] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const ERR: Record<string, string> = {
    makerChecker: T("Bạn là người tạo yêu cầu — cần một Platform Admin khác duyệt.", "You created this request — another Platform Admin must review it."),
    stale: T("Dữ liệu đã thay đổi kể từ khi tạo yêu cầu. Từ chối yêu cầu này và tạo yêu cầu mới trên dữ liệu hiện tại.", "The data changed since this request was made. Reject it and create a new one on current data."),
    invalidNow: T("Yêu cầu không còn hợp lệ với dữ liệu hiện tại (vd. tenant đã tắt năng lực, email đã có người dùng). Hãy từ chối.", "The request is no longer valid (e.g. the tenant disabled a capability or the email is now taken). Reject it."),
    notEditable: T("Client không còn ở trạng thái cho phép sửa.", "The client is no longer editable."),
    notPending: T("Yêu cầu đã được xử lý — tải lại trang.", "The request was already handled — reload the page."),
    reason: T("Nhập lý do từ chối (ít nhất 5 ký tự).", "Enter a rejection reason (at least 5 characters)."),
    notOwner: T("Chỉ người tạo được huỷ.", "Only the requester can cancel."),
  };
  const done = (r: { ok: boolean; error?: string }) => {
    if (r.ok) {
      dlg.current?.close();
      router.refresh();
    } else setErr(ERR[r.error ?? ""] ?? r.error ?? "error");
  };
  const open = (m: "APPROVE" | "REJECT") => {
    setMode(m);
    setNote("");
    setErr(null);
    dlg.current?.showModal();
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {mine ? (
        <>
          <span className="text-[12.5px] text-muted">{T("Chờ Platform Admin khác duyệt", "Awaiting another Platform Admin")}</span>
          <button type="button" className={btn.ghost} disabled={pending} onClick={() => start(async () => done(await cancelClientChange(id)))}>{T("Huỷ yêu cầu", "Cancel request")}</button>
        </>
      ) : (
        <>
          <button type="button" className={btn.danger} onClick={() => open("REJECT")}>{T("Từ chối", "Reject")}</button>
          <button type="button" className={btn.primary} onClick={() => open("APPROVE")}>{T("Duyệt & áp dụng", "Approve & apply")}</button>
        </>
      )}
      {err && !dlg.current?.open && <p className="w-full text-[13px] text-red-600" role="alert">{err}</p>}
      {!mine && (
      <dialog ref={dlg} className="m-auto w-[460px] rounded-[var(--radius-card)] p-0 text-left backdrop:bg-ink/40 backdrop:backdrop-blur-sm" aria-labelledby={`rv-${id}`}>
        <div className="space-y-4 p-6">
          <h3 id={`rv-${id}`} className="text-[17px] font-semibold">{mode === "APPROVE" ? T("Duyệt và áp dụng thay đổi?", "Approve and apply this change?") : T("Từ chối yêu cầu?", "Reject this request?")}</h3>
          <p className="text-[13.5px] text-muted">
            {mode === "APPROVE" ? T("Thay đổi được ghi vào client ngay và lưu nhật ký kiểm toán.", "The change is written to the client immediately and audited.") : T("Người tạo sẽ thấy lý do từ chối.", "The requester will see the reason.")}
          </p>
          <label className="block space-y-1.5">
            <span className="text-[13px] font-medium">{mode === "APPROVE" ? T("Ghi chú (không bắt buộc)", "Note (optional)") : <>{T("Lý do", "Reason")} <span className="text-red-600">*</span></>}</span>
            <input autoFocus value={note} onChange={(e) => setNote(e.target.value)} className={input} />
          </label>
          {err && <p className="text-[13px] text-red-600" role="alert">{err}</p>}
          <div className="flex justify-end gap-2">
            <button type="button" className={btn.secondary} onClick={() => dlg.current?.close()}>{T("Huỷ", "Cancel")}</button>
            <button type="button" disabled={pending || (mode === "REJECT" && note.trim().length < 5)}
              className={btn.primary + (mode === "REJECT" ? " bg-red-600 hover:bg-red-700" : "")}
              onClick={() => start(async () => done(await reviewClientChange(id, mode, note)))}>
              {pending ? T("Đang xử lý…", "Working…") : mode === "APPROVE" ? T("Duyệt & áp dụng", "Approve & apply") : T("Từ chối", "Reject")}
            </button>
          </div>
        </div>
      </dialog>
      )}
    </div>
  );
}
