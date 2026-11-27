import { Suspense, useEffect } from "react"
import { AnimatePresence } from "motion/react"
import { useLocation, useOutlet } from "react-router"
import { PageTransition } from "@/components/motion/PageTransition"
import { ScrollProgress } from "@/components/motion/ScrollProgress"
import { CustomCursor } from "@/components/layout/CustomCursor"
import { ErrorBoundary } from "@/components/layout/ErrorBoundary"
import { IntroLoader } from "@/components/layout/IntroLoader"
import { PageSkeleton } from "@/components/layout/PageSkeleton"
import { SiteFooter } from "@/components/layout/SiteFooter"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { saveScrollPosition } from "@/lib/scroll"

export function Layout() {
  const location = useLocation()
  const outlet = useOutlet()

  // Remember where each history entry was scrolled to, for back/forward restoration.
  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => saveScrollPosition(location.key))
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
    }
  }, [location.key])

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only rounded-full bg-oven px-5 py-3 font-semibold text-cream focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-(--z-loader)"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <AnimatePresence mode="wait" initial={false}>
          <PageTransition key={location.pathname}>
            <ErrorBoundary>
              <Suspense fallback={<PageSkeleton />}>{outlet}</Suspense>
            </ErrorBoundary>
          </PageTransition>
        </AnimatePresence>
      </main>
      <SiteFooter />
      <div className="grain-layer" aria-hidden />
      <IntroLoader />
      <CustomCursor />
    </div>
  )
}
