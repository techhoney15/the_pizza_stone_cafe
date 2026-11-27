import type { Transition, Variants } from "motion/react"

/** Brand easing — a soft, confident ease-out. Mirrors `--ease-brand` in CSS. */
export const EASE = [0.22, 1, 0.36, 1] as const

/** Duration scale in seconds. Mirrors `--dur-*` in CSS. */
export const DURATION = {
  fast: 0.15,
  base: 0.3,
  slow: 0.6,
  slower: 0.9,
} as const

/** Spring presets. `soft` for large surfaces, `snappy` for UI, `bouncy` for playful accents. */
export const SPRING = {
  soft: { type: "spring", stiffness: 120, damping: 22, mass: 0.9 },
  snappy: { type: "spring", stiffness: 420, damping: 34 },
  bouncy: { type: "spring", stiffness: 300, damping: 14 },
} as const satisfies Record<string, Transition>

/** Stagger offsets between children, in seconds. */
export const STAGGER = {
  tight: 0.04,
  base: 0.08,
  loose: 0.14,
} as const

/** Shared viewport settings for scroll reveals: animate once, slightly before entering. */
export const VIEWPORT = { once: true, margin: "-80px" } as const

/** Fade + rise. Use with `initial="hidden" whileInView="show"`. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: DURATION.slow, ease: EASE } },
}

/** Plain fade — the only effect kept for reduced-motion users. */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: DURATION.slow, ease: EASE } },
}

/** Gentle scale-in for images and cards. */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  show: { opacity: 1, scale: 1, transition: { duration: DURATION.slower, ease: EASE } },
}

/** Parent that staggers its children's `show` state. */
export const staggerContainer = (stagger: number = STAGGER.base, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
})

/** A line of text sliding up from behind a mask. */
export const lineReveal: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: DURATION.slower, ease: EASE } },
}

/** Route transition: fade with a slight rise. */
export const pageVariants: Variants = {
  initial: { opacity: 0, y: 12 },
  enter: { opacity: 1, y: 0, transition: { duration: DURATION.base, ease: EASE } },
  exit: { opacity: 0, y: -8, transition: { duration: DURATION.fast, ease: EASE } },
}
