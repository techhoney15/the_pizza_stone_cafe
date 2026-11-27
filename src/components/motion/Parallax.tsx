import { useRef, type ReactNode } from "react"
import { m, useScroll, useTransform } from "motion/react"
import { useIsSmallScreen, useReducedMotionSafe } from "@/hooks/useMotionPrefs"
import { cn } from "@/lib/utils"

interface ParallaxProps {
  children: ReactNode
  className?: string
  /** Pixels of travel across the element's pass through the viewport. Negative moves up. */
  offset?: number
}

/**
 * Scroll-linked vertical drift. Uses Motion's scroll hooks (no scroll listeners
 * on the main thread). Disabled on small screens, low-power devices and for
 * reduced motion.
 */
export function Parallax({ children, className, offset = 60 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotionSafe()
  const small = useIsSmallScreen()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset])
  const enabled = !reduced && !small

  return (
    <m.div ref={ref} className={cn(className)} style={enabled ? { y } : undefined}>
      {children}
    </m.div>
  )
}
