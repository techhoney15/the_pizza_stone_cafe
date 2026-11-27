import type { ReactNode } from "react"
import { m, type Variants } from "motion/react"
import { fadeIn, fadeUp, staggerContainer, VIEWPORT } from "@/lib/motion"
import { useReducedMotionSafe } from "@/hooks/useMotionPrefs"

interface RevealProps {
  children: ReactNode
  className?: string
  /** Seconds before this reveal starts. */
  delay?: number
  variants?: Variants
}

/**
 * Fades and rises its content into view once, using IntersectionObserver
 * (offscreen content never animates). Reduced motion gets a plain fade.
 */
export function Reveal({ children, className, delay = 0, variants = fadeUp }: RevealProps) {
  const reduced = useReducedMotionSafe()
  return (
    <m.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={reduced ? fadeIn : variants}
      transition={{ delay }}
    >
      {children}
    </m.div>
  )
}

interface RevealGroupProps {
  children: ReactNode
  className?: string
  stagger?: number
  delay?: number
  as?: "div" | "ul" | "ol" | "dl"
}

/** Staggers its <RevealItem> children into view. */
export function RevealGroup({ children, className, stagger, delay = 0, as = "div" }: RevealGroupProps) {
  const Component = m[as]
  return (
    <Component className={className} initial="hidden" whileInView="show" viewport={VIEWPORT} variants={staggerContainer(stagger, delay)}>
      {children}
    </Component>
  )
}

/** A child of <RevealGroup>. */
export function RevealItem({ children, className, as = "div" }: { children: ReactNode; className?: string; as?: "div" | "li" }) {
  const reduced = useReducedMotionSafe()
  const Component = m[as]
  return (
    <Component className={className} variants={reduced ? fadeIn : fadeUp}>
      {children}
    </Component>
  )
}
