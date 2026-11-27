import type { ReactNode } from "react"
import { LazyMotion, MotionConfig } from "motion/react"

// Full feature set (layout, drag) is loaded after first paint to keep initial JS small.
const loadFeatures = () => import("./motion-features").then((mod) => mod.default)

/** Wraps the app: lazy-loaded Motion features, and reduced-motion honoured everywhere. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  )
}
