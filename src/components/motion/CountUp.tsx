import { useEffect, useRef } from "react"
import { animate, useInView } from "motion/react"
import { useReducedMotionSafe } from "@/hooks/useMotionPrefs"
import { EASE } from "@/lib/motion"

interface CountUpProps {
  value: number
  /** Renders the number, e.g. formatPrice. Must be deterministic. */
  format?: (n: number) => string
  className?: string
  /** Seconds. */
  duration?: number
}

/**
 * Counts up to `value` when scrolled into view, and between values when it
 * changes (e.g. switching pizza sizes). The final value is always what the
 * markup starts with, so reduced-motion users, screen readers and copy/paste
 * all get the real number. Writes to the DOM directly — no re-renders per frame.
 */
export function CountUp({ value, format = String, className, duration = 0.9 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })
  const reduced = useReducedMotionSafe()
  const shown = useRef<number | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !inView) return
    if (reduced) {
      el.textContent = format(value)
      shown.current = value
      return
    }
    const from = shown.current ?? 0
    const controls = animate(from, value, {
      duration: shown.current === null ? duration : duration * 0.6,
      ease: EASE,
      onUpdate: (n) => {
        el.textContent = format(Math.round(n))
      },
      onComplete: () => {
        shown.current = value
      },
    })
    return () => {
      controls.stop()
      shown.current = value
    }
  }, [value, inView, reduced, format, duration])

  return (
    <span ref={ref} className={className}>
      {format(value)}
    </span>
  )
}
