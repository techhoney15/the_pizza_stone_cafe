import { useLayoutEffect, type ReactNode } from "react"
import { m } from "motion/react"
import { useLocation, useNavigationType } from "react-router"
import { pageVariants } from "@/lib/motion"
import { readScrollPositions } from "@/lib/scroll"

/**
 * Route transition wrapper (fade + slight rise). On new navigations it scrolls
 * to the top; on back/forward (POP) it restores the saved position.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const location = useLocation()
  const navType = useNavigationType()

  useLayoutEffect(() => {
    if (location.hash) return
    const saved = navType === "POP" ? readScrollPositions()[location.key] : undefined
    window.scrollTo({ top: saved ?? 0, behavior: "instant" })
  }, [location.key, location.hash, navType])

  return (
    <m.div variants={pageVariants} initial="initial" animate="enter" exit="exit">
      {children}
    </m.div>
  )
}
