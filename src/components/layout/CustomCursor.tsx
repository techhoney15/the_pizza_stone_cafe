import { useEffect, useState } from "react"
import { m, useMotionValue, useSpring } from "motion/react"
import { useCanHover, useReducedMotionSafe } from "@/hooks/useMotionPrefs"
import { SPRING } from "@/lib/motion"
import { cn } from "@/lib/utils"

const INTERACTIVE = "a, button, [role='button'], label, summary, [data-cursor='grow']"
const TEXT_ENTRY = "input, textarea, select, [contenteditable='true']"

/**
 * Desktop-only trailing ring that grows over interactive elements.
 * The native cursor is never hidden, and the ring disappears over text inputs.
 */
export function CustomCursor() {
  const canHover = useCanHover()
  const reduced = useReducedMotionSafe()
  const enabled = canHover && !reduced
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, SPRING.snappy)
  const sy = useSpring(y, SPRING.snappy)
  const [mode, setMode] = useState<"idle" | "grow" | "hidden">("hidden")

  useEffect(() => {
    if (!enabled) return
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      x.set(e.clientX)
      y.set(e.clientY)
      const target = e.target instanceof Element ? e.target : null
      setMode(target?.closest(TEXT_ENTRY) ? "hidden" : target?.closest(INTERACTIVE) ? "grow" : "idle")
    }
    const onLeave = () => setMode("hidden")
    window.addEventListener("pointermove", onMove, { passive: true })
    document.documentElement.addEventListener("pointerleave", onLeave)
    return () => {
      window.removeEventListener("pointermove", onMove)
      document.documentElement.removeEventListener("pointerleave", onLeave)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <m.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-(--z-cursor) hidden md:block"
      style={{ x: sx, y: sy }}
    >
      <div
        className={cn(
          "-translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-tomato/70 transition-[width,height,opacity,background-color] duration-300 ease-brand",
          mode === "grow" ? "size-12 bg-tomato/10" : "size-7",
          mode === "hidden" ? "opacity-0" : "opacity-100",
        )}
      />
    </m.div>
  )
}
