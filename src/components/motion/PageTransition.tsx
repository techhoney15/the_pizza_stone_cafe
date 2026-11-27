import { useLayoutEffect, useState, type ReactNode } from "react"
import { m } from "motion/react"
import { useLocation, useNavigationType } from "react-router"
import { pageVariants } from "@/lib/motion"
import { readScrollPositions } from "@/lib/scroll"

/**
 * Route transition wrapper (fade + slight rise). Keyed by pathname in the layout,
 * so it remounts per page but not when only search params change (menu filters).
 * New navigations scroll to the top; back/forward (POP) restores the saved position.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const location = useLocation()
  const navType = useNavigationType()
  const [arrival] = useState(() => ({ key: location.key, hash: location.hash, pop: navType === "POP" }))

  useLayoutEffect(() => {
    if (arrival.hash) {
      document.getElementById(arrival.hash.slice(1))?.scrollIntoView()
      return
    }
    const saved = arrival.pop ? readScrollPositions()[arrival.key] : undefined
    window.scrollTo({ top: saved ?? 0, behavior: "instant" })
  }, [arrival])

  return (
    <m.div variants={pageVariants} initial="initial" animate="enter" exit="exit">
      {children}
    </m.div>
  )
}
