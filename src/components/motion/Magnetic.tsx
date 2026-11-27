import { useRef, type ReactNode, type PointerEvent } from "react"
import { m, useMotionValue, useSpring } from "motion/react"
import { useCanHover, useReducedMotionSafe } from "@/hooks/useMotionPrefs"
import { SPRING } from "@/lib/motion"
import { cn } from "@/lib/utils"

interface MagneticProps {
  children: ReactNode
  className?: string
  /** How far (0–1) the element follows the pointer. */
  strength?: number
}

/**
 * Pulls its child gently toward the pointer. Mouse/trackpad only; inert on
 * touch, low-power and reduced-motion devices. Wrap a link or button.
 */
export function Magnetic({ children, className, strength = 0.28 }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const canHover = useCanHover()
  const reduced = useReducedMotionSafe()
  const x = useSpring(useMotionValue(0), SPRING.snappy)
  const y = useSpring(useMotionValue(0), SPRING.snappy)
  const active = canHover && !reduced

  const onMove = (e: PointerEvent<HTMLSpanElement>) => {
    if (!active || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <m.span
      ref={ref}
      className={cn("inline-flex", className)}
      style={active ? { x, y } : undefined}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
    </m.span>
  )
}
