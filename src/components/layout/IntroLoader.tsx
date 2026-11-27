import { useEffect, useState } from "react"
import { AnimatePresence, m } from "motion/react"
import { PizzaSlice } from "@/components/decor/Decor"
import { useReducedMotionSafe } from "@/hooks/useMotionPrefs"
import { safeSession } from "@/lib/device"
import { EASE } from "@/lib/motion"

const SEEN_KEY = "psc:intro-seen"

/**
 * Branded curtain shown once per session (< 1s). The page renders underneath
 * from the start, so it never delays content or the hero image. Click, tap or
 * press any key to skip. Skipped entirely for reduced motion.
 */
export function IntroLoader() {
  const reduced = useReducedMotionSafe()
  const [visible, setVisible] = useState(() => !reduced && safeSession.get(SEEN_KEY) === null)

  useEffect(() => {
    if (!visible) return
    safeSession.set(SEEN_KEY, "1")
    const hide = () => setVisible(false)
    const timer = window.setTimeout(hide, 900)
    window.addEventListener("keydown", hide, { once: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener("keydown", hide)
    }
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          aria-hidden
          onPointerDown={() => setVisible(false)}
          className="fixed inset-0 z-(--z-loader) flex cursor-pointer items-center justify-center bg-oven text-cream"
          initial={{ clipPath: "inset(0 0 0 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 0.6, ease: EASE } }}
        >
          <m.div
            className="flex flex-col items-center gap-3"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <PizzaSlice className="size-12 text-gold" />
            <p className="font-display text-3xl font-semibold tracking-tight">
              Pizza Stone <em className="font-normal text-gold">Café</em>
            </p>
            <p className="font-hand text-xl text-cream/70">firing up the oven…</p>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
