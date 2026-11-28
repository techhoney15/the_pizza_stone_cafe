import { useEffect, useState } from "react"
import { m, useMotionValueEvent, useScroll } from "motion/react"
import { Phone } from "lucide-react"
import { Link, useLocation } from "react-router"
import { BrandMark } from "@/components/layout/BrandMark"
import { buttonVariants } from "@/components/ui/button"
import { site } from "@/data/site"
import { useReducedMotionSafe } from "@/hooks/useMotionPrefs"
import { NAV_LINKS, prefetchMenu } from "@/lib/routes"
import { cn } from "@/lib/utils"

/** True while the footer's #visit section is on screen. */
function useVisitInView(): boolean {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = document.getElementById("visit")
    if (!el || typeof IntersectionObserver === "undefined") return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "0px 0px -25% 0px" })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return inView
}

export function SiteHeader() {
  const location = useLocation()
  const reduced = useReducedMotionSafe()
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const visitInView = useVisitInView()

  useMotionValueEvent(scrollY, "change", (y) => {
    const next = y > 24
    if (next !== scrolled) setScrolled(next)
  })

  const overHero = location.pathname === "/" && !scrolled
  const activeKey = visitInView ? "visit" : location.pathname

  const items: { key: string; label: string; to?: string; href?: string }[] = [
    ...NAV_LINKS.map((link) => ({ key: link.to, label: link.label, to: link.to })),
    { key: "visit", label: "Visit", href: "#visit" },
  ]

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-(--z-header) pt-[env(safe-area-inset-top)] transition-[background-color,box-shadow] duration-500 ease-brand",
        overHero ? "on-dark bg-transparent" : "glass shadow-warm-md",
      )}
    >
      <div
        className={cn(
          "shell flex items-center justify-between gap-2 transition-[height] duration-500 ease-brand sm:gap-4",
          scrolled ? "h-16" : "h-[4.5rem] md:h-20",
        )}
      >
        <BrandMark tone={overHero ? "light" : "dark"} compact={scrolled} collapse />

        <nav
          aria-label="Main"
          className={cn(
            "flex items-center rounded-full border p-1 transition-colors duration-500",
            overHero ? "border-cream/20 bg-oven/35 backdrop-blur-md" : "border-crust/80 bg-parchment/70",
          )}
        >
          {items.map((item) => {
            const active = activeKey === item.key
            const className = cn(
              "relative flex min-h-10 items-center rounded-full px-2.5 text-sm font-semibold transition-colors duration-300 min-[360px]:px-3.5 sm:px-5",
              active
                ? overHero
                  ? "text-oven"
                  : "text-cream"
                : overHero
                  ? "text-cream/85 can-hover:text-cream"
                  : "text-espresso can-hover:text-tomato-deep",
            )
            const content = (
              <>
                {active && (
                  <m.span
                    layoutId="nav-pill"
                    aria-hidden
                    className={cn("absolute inset-0 -z-10 rounded-full shadow-warm-md", overHero ? "bg-gold" : "bg-oven")}
                    transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                {item.label}
              </>
            )
            return item.to ? (
              <Link
                key={item.key}
                to={item.to}
                aria-current={active ? "page" : undefined}
                onPointerEnter={item.to === "/menu" ? prefetchMenu : undefined}
                onFocus={item.to === "/menu" ? prefetchMenu : undefined}
                className={cn(className, "isolate")}
              >
                {content}
              </Link>
            ) : (
              <a key={item.key} href={item.href} aria-current={active ? "location" : undefined} className={cn(className, "isolate")}>
                {content}
              </a>
            )
          })}
        </nav>

        <a
          href={site.phoneHref}
          aria-label={`Call ${site.phone}`}
          className={cn(
            buttonVariants({ variant: overHero ? "light" : "primary", size: "md" }),
            "shine size-11 shrink-0 px-0 lg:w-auto lg:px-5",
          )}
        >
          <Phone aria-hidden />
          <span className="hidden lg:inline">Call {site.phone}</span>
        </a>
      </div>
    </header>
  )
}
