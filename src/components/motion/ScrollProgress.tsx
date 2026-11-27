import { m, useScroll, useSpring } from "motion/react"
import { SPRING } from "@/lib/motion"

/** Thin tomato bar showing how far down the page you are. Decorative. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { ...SPRING.snappy, restDelta: 0.001 })
  return (
    <m.div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-(--z-loader) h-[3px] origin-left bg-tomato"
      style={{ scaleX }}
    />
  )
}
