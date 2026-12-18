import * as React from "react"
import { ICON_PATHS } from "./icon-paths"

type IconProps = Omit<React.ComponentProps<"svg">, "name"> & {
  /** shadcn/Lucide-style name, e.g. "circle-check". */
  name: string
  size?: number | string
}

/** Phosphor icon by name (same markup as the prototype's former design-system bundle). */
function Icon({ name, size = 16, className, style, ...props }: IconProps) {
  const markup = (ICON_PATHS as Record<string, string>)[name]
  if (!markup) console.warn("Icon: unknown icon '" + name + "'")
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 256 256"
      fill="currentColor"
      aria-hidden="true"
      data-icon={name}
      className={className}
      style={style}
      dangerouslySetInnerHTML={{ __html: markup || "" }}
      {...props}
    />
  )
}

const ICON_NAMES = Object.keys(ICON_PATHS)

export { Icon, ICON_NAMES }
