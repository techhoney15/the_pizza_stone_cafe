import type { ReactNode } from "react"
import { m } from "motion/react"
import { EASE, lineReveal, staggerContainer, STAGGER } from "@/lib/motion"
import { useReducedMotionSafe } from "@/hooks/useMotionPrefs"
import { cn } from "@/lib/utils"

interface SplitTextProps {
  /** Each entry is one visual line, revealed from behind its own mask. */
  lines: ReactNode[]
  className?: string
  lineClassName?: string
  /** Seconds before the first line starts. */
  delay?: number
  /** Animate on mount (hero) instead of when scrolled into view. */
  immediate?: boolean
}

/**
 * Line-mask headline reveal. Lines are passed explicitly so the break points are
 * art-directed and never depend on measuring text. Text stays in the DOM for
 * screen readers and search engines; only transforms animate.
 */
export function SplitText({ lines, className, lineClassName, delay = 0, immediate = false }: SplitTextProps) {
  const reduced = useReducedMotionSafe()
  const trigger = immediate ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "-60px" } }

  if (reduced) {
    return (
      <m.span
        className={cn("block", className)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: EASE, delay }}
      >
        {lines.map((line, i) => (
          <span key={i} className={cn("block", lineClassName)}>
            {line}
          </span>
        ))}
      </m.span>
    )
  }

  return (
    <m.span className={cn("block", className)} initial="hidden" {...trigger} variants={staggerContainer(STAGGER.loose, delay)}>
      {lines.map((line, i) => (
        // Bottom padding keeps descenders and italics from being clipped by the mask.
        <span key={i} className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
          <m.span className={cn("block will-change-transform", lineClassName)} variants={lineReveal}>
            {line}
          </m.span>
        </span>
      ))}
    </m.span>
  )
}
