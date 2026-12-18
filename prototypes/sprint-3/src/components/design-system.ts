// The prototype's design system, built from shadcn/ui (https://github.com/shadcn-ui/ui, new-york-v4 registry).
//   shadcn/ui components:  Input, Label, Switch, Checkbox, Spinner, Toaster (sonner)
//   UrBox extensions:      Icon (Phosphor set), StatusBadge, FileDropzone
// The screens use it as `DS.<Component>`. It is also published on window under the namespace the
// original prototype used, because the vendored shell scripts and a few screen logics read it from there.
import { toast } from "sonner"
import { Checkbox } from "@/components/ui/checkbox"
import { FileDropzone } from "@/components/ui/file-dropzone"
import { Icon, ICON_NAMES } from "@/components/ui/icon"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Toaster as SonnerToaster } from "@/components/ui/sonner"
import { Spinner } from "@/components/ui/spinner"
import { PORTAL_STATUSES, StatusBadge } from "@/components/ui/status-badge"
import { Switch } from "@/components/ui/switch"

/** sonner Toaster, plus `Toaster.toast(message)` (the API the screen logic calls). */
const Toaster = Object.assign(SonnerToaster, { toast })

export const DS = {
  Checkbox,
  FileDropzone,
  Icon,
  ICON_NAMES,
  Input,
  Label,
  PORTAL_STATUSES,
  Spinner,
  StatusBadge,
  Switch,
  Toaster,
}

const w = window as unknown as Record<string, unknown>
w.ShadcnUiDesignSystem_380871 = Object.assign((w.ShadcnUiDesignSystem_380871 as object) || {}, DS)
