import * as React from "react"
import { cn } from "@/lib/utils"
import { Icon } from "./icon"

const fmtSize = (b: number) =>
  b >= 1048576 ? (b / 1048576).toFixed(1).replace(".", ",") + " MB" : Math.max(1, Math.round(b / 1024)) + " KB"
const okType = (f: File, accept?: string) => {
  if (!accept) return true
  return accept
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .some((a) =>
      a.startsWith(".") ? f.name.toLowerCase().endsWith(a) : a.endsWith("/*") ? f.type.startsWith(a.slice(0, -1)) : f.type === a
    )
}

type FileDropzoneProps = Omit<React.ComponentProps<"div">, "title"> & {
  accept?: string
  multiple?: boolean
  maxSizeMB?: number
  files?: File[]
  onFilesChange?: (files: File[]) => void
  title?: React.ReactNode
  hint?: React.ReactNode
  disabled?: boolean
  invalid?: boolean
  renderFileMeta?: (f: File) => React.ReactNode
}

/** UrBox extension: drag-and-drop file picker with validation and a file list (shadcn Item markup). */
function FileDropzone({
  accept,
  multiple = false,
  maxSizeMB = 5,
  files,
  onFilesChange,
  title = "Kéo thả file vào đây hoặc bấm để chọn",
  hint,
  disabled,
  invalid,
  renderFileMeta,
  className,
  ...props
}: FileDropzoneProps) {
  const [inner, setInner] = React.useState<File[]>([])
  const [over, setOver] = React.useState(false)
  const [error, setError] = React.useState("")
  const input = React.useRef<HTMLInputElement>(null)
  const list = files !== undefined ? files : inner
  const set = (n: File[]) => {
    if (files === undefined) setInner(n)
    onFilesChange && onFilesChange(n)
  }
  const add = (fl: FileList | null) => {
    const arr = Array.from(fl || [])
    const bad = arr.find((f) => !okType(f, accept))
    const big = arr.find((f) => f.size > maxSizeMB * 1048576)
    if (bad) return setError("File " + bad.name + " không đúng định dạng. Chấp nhận: " + accept + ".")
    if (big) return setError("File " + big.name + " vượt quá " + maxSizeMB + " MB.")
    setError("")
    set(multiple ? [...list, ...arr] : arr.slice(0, 1))
  }
  const autoHint =
    hint ??
    [accept && accept.split(",").map((s) => s.trim()).join(", "), "tối đa " + maxSizeMB + " MB"].filter(Boolean).join(" · ")
  const showZone = multiple || list.length === 0
  return (
    <div data-slot="file-dropzone-root" className={cn(className)} {...props}>
      {showZone && (
        <button
          type="button"
          data-slot="file-dropzone"
          data-dragging={over ? "true" : undefined}
          aria-invalid={invalid || !!error || undefined}
          disabled={disabled}
          onClick={() => input.current && input.current.click()}
          onDragOver={(e) => {
            e.preventDefault()
            setOver(true)
          }}
          onDragLeave={() => setOver(false)}
          onDrop={(e) => {
            e.preventDefault()
            setOver(false)
            add(e.dataTransfer.files)
          }}
        >
          <span data-slot="file-dropzone-icon">
            <Icon name="upload" size={20} />
          </span>
          <span style={{ fontSize: 14, fontWeight: 500 }}>{title}</span>
          {autoHint && <span style={{ fontSize: 13, color: "var(--muted-foreground)" }}>{autoHint}</span>}
        </button>
      )}
      <input
        ref={input}
        type="file"
        hidden
        accept={accept}
        multiple={multiple}
        onChange={(e) => {
          add(e.target.files)
          e.target.value = ""
        }}
      />
      {error && (
        <div data-slot="field-error" role="alert">
          {error}
        </div>
      )}
      {list.length > 0 && (
        <ul style={{ display: "grid", gap: 8 }}>
          {list.map((f, i) => (
            <li key={f.name + i} data-slot="item" data-variant="outline" data-size="sm">
              <div data-slot="item-media" data-variant="icon">
                <Icon name="file-text" />
              </div>
              <div data-slot="item-content">
                <div data-slot="item-title">{f.name}</div>
                <div data-slot="item-description">{renderFileMeta ? renderFileMeta(f) : fmtSize(f.size || 0)}</div>
              </div>
              <div data-slot="item-actions">
                <button
                  type="button"
                  data-slot="button"
                  data-variant="ghost"
                  data-size="sm"
                  onClick={() => set(list.filter((_, j) => j !== i))}
                >
                  Gỡ file
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export { FileDropzone }
