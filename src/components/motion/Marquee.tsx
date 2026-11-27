import type { ReactNode } from "react"
import { isLowPowerDevice } from "@/lib/device"
import { cn } from "@/lib/utils"

const SPEED_FACTOR = isLowPowerDevice() ? 1.8 : 1

interface MarqueeProps {
  /** One copy of the content; it is repeated to fill the loop. */
  children: ReactNode
  /** Seconds per loop. Longer = slower. */
  duration?: number
  className?: string
}

/**
 * Infinite CSS marquee. Decorative only (aria-hidden) — anything it says must
 * also appear elsewhere on the page. Pauses on hover, runs slower on low-power
 * devices and stops entirely for
 * reduced-motion users (global CSS rule).
 */
export function Marquee({ children, duration = 40, className }: MarqueeProps) {
  const copy = (key: string) => (
    <div key={key} className="flex shrink-0 items-center">
      {children}
      {children}
    </div>
  )
  return (
    <div className={cn("group/marquee overflow-hidden", className)} aria-hidden>
      <div
        className="flex w-max animate-marquee group-hover/marquee:[animation-play-state:paused]"
        style={{ ["--marquee-duration" as string]: `${duration * SPEED_FACTOR}s` }}
      >
        {copy("a")}
        {copy("b")}
      </div>
    </div>
  )
}
