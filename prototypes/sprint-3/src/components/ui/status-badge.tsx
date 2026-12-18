import * as React from "react"
import { cn } from "@/lib/utils"

/** Business statuses shared by every UrBox portal. key → [Vietnamese label, tone]. */
export const PORTAL_STATUSES: Record<string, [string, string]> = {
  draft: ["Bản nháp", "neutral"],
  pending: ["Chờ duyệt", "warning"],
  unreconciled: ["Chưa đối soát", "warning"],
  processing: ["Đang xử lý", "brand"],
  approved: ["Đã duyệt", "success"],
  active: ["Đang hoạt động", "success"],
  completed: ["Hoàn thành", "success"],
  reconciled: ["Đã đối soát", "success"],
  paid: ["Đã thanh toán", "success"],
  scheduled: ["Đã lên lịch", "info"],
  sent: ["Đã gửi", "info"],
  redeemed: ["Đã sử dụng", "info"],
  paused: ["Tạm dừng", "neutral"],
  expired: ["Hết hạn", "neutral"],
  rejected: ["Từ chối", "danger"],
  failed: ["Thất bại", "danger"],
  cancelled: ["Đã hủy", "danger"],
  mismatch: ["Lệch đối soát", "danger"],
  overdue: ["Quá hạn", "danger"],
}

type StatusBadgeProps = React.ComponentProps<"span"> & {
  status?: string
  tone?: "neutral" | "warning" | "brand" | "success" | "info" | "danger" | string
  variant?: "soft" | "outline" | "solid" | string
  dot?: boolean
}

/**
 * UrBox extension of the shadcn Badge for workflow statuses.
 * Colours come from the --status-* tokens (styles/design-system.css, [data-slot="status-badge"]).
 */
function StatusBadge({ status = "", tone, variant = "soft", dot = true, className, children, ...props }: StatusBadgeProps) {
  const def = PORTAL_STATUSES[status] || [status, "neutral"]
  return (
    <span
      data-slot="status-badge"
      data-tone={tone || def[1]}
      data-variant={variant}
      data-status={status}
      className={cn(className)}
      {...props}
    >
      {dot && <span data-slot="status-badge-dot" aria-hidden="true" />}
      {children ?? def[0]}
    </span>
  )
}

export { StatusBadge }
