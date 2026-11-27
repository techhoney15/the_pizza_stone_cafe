import { useRef, type ReactNode, type PointerEvent } from "react"
import { m, useMotionValue, useSpring, useTransform } from "motion/react"
import { useCanHover, useReducedMotionSafe } from "@/hooks/useMotionPrefs"
import { SPRING } from "@/lib/motion"
import { cn } from "@/lib/utils"

interface TiltCardProps {
  children: ReactNode
  className?: string
  /** Maximum rotation in degrees. */
  max?: number
}

/**
 * Subtle 3D tilt that follows the mouse. Mouse/trackpad only — touch devices
 * get press feedback instead (see the card's `active:` styles).
 */
export function TiltCard({ children, className, max = 6 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const canHover = useCanHover()
  const reduced = useReducedMotionSafe()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), SPRING.soft)
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), SPRING.soft)
  const active = canHover && !reduced

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!active || e.pointerType !== "mouse" || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  const reset = () => {
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <m.div
      ref={ref}
      className={cn("h-full [perspective:900px]", className)}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      <m.div className="h-full [transform-style:preserve-3d]" style={active ? { rotateX, rotateY } : undefined}>
        {children}
      </m.div>
    </m.div>
  )
}
