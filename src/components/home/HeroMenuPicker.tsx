import { useEffect, useState } from "react"
import { m } from "motion/react"
import { ArrowRight, Hand } from "lucide-react"
import { Link } from "react-router"
import { CategoryIcon } from "@/components/food/CategoryIcon"
import { categories } from "@/data/categories"
import { itemsByCategory } from "@/data/menu"
import { useReducedMotionSafe } from "@/hooks/useMotionPrefs"
import { EASE } from "@/lib/motion"
import { prefetchMenu } from "@/lib/routes"
import { cn } from "@/lib/utils"

const SPOTLIGHT_MS = 1700

/**
 * First-screen menu shortcuts. A gold spotlight hops between categories to invite
 * a tap; it freezes on whatever the visitor hovers or focuses, and stays still for
 * reduced motion.
 */
export function HeroMenuPicker({ delay = 0 }: { delay?: number }) {
  const reduced = useReducedMotionSafe()
  const [spot, setSpot] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (reduced || paused) return
    const id = window.setInterval(() => setSpot((i) => (i + 1) % categories.length), SPOTLIGHT_MS)
    return () => window.clearInterval(id)
  }, [reduced, paused])

  return (
    <m.nav
      aria-labelledby="hero-menu-heading"
      initial={{ opacity: 0, y: reduced ? 0 : 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.8, ease: EASE }}
      className="mt-6 max-w-3xl rounded-card sm:mt-8 border border-cream/15 bg-oven/55 p-4 shadow-warm-xl backdrop-blur-md sm:p-5 short:mt-4 short:p-3"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 id="hero-menu-heading" className="label flex items-center gap-2 text-gold">
          <Hand className="size-4 -rotate-12" aria-hidden /> What are you craving? Tap to see the menu
        </h2>
        <Link
          to="/menu"
          onPointerEnter={prefetchMenu}
          onFocus={prefetchMenu}
          className="link-underline hidden min-h-11 shrink-0 items-center gap-1 text-sm font-semibold text-cream sm:inline-flex"
        >
          Full menu <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>

      <ul
        className="mt-3 flex flex-wrap gap-1.5 sm:gap-2"
        onPointerLeave={() => setPaused(false)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false)
        }}
      >
        {categories.map((category, index) => {
          const active = index === spot
          return (
            <m.li
              key={category.id}
              initial={{ opacity: 0, scale: reduced ? 1 : 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: delay + 0.15 + index * 0.05, duration: 0.45, ease: EASE }}
            >
              <Link
                to={`/menu?category=${category.id}`}
                onPointerEnter={() => {
                  setSpot(index)
                  setPaused(true)
                  prefetchMenu()
                }}
                onFocus={() => {
                  setSpot(index)
                  setPaused(true)
                  prefetchMenu()
                }}
                className={cn(
                  "relative isolate inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3 text-sm sm:gap-2 sm:px-4 font-semibold transition-[color,border-color,transform] duration-300 ease-brand active:scale-95",
                  active ? "border-gold text-oven" : "border-cream/25 bg-cream/8 text-cream",
                )}
              >
                {active && (
                  <m.span
                    layoutId="hero-menu-spotlight"
                    aria-hidden
                    className="absolute inset-0 -z-10 rounded-full bg-gold shadow-[0_0_28px_rgb(217_164_65/0.55)]"
                    transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                  >
                    {!reduced && <span className="pulse-halo block size-full rounded-full" />}
                  </m.span>
                )}
                <CategoryIcon name={category.icon} className="size-4 shrink-0" />
                {category.name}
                <span
                  className={cn(
                    "price rounded-full px-1.5 text-xs tabular-nums",
                    active ? "bg-oven/15 text-oven" : "bg-cream/12 text-cream/75",
                  )}
                >
                  {itemsByCategory(category.id).length}
                  <span className="sr-only"> items</span>
                </span>
              </Link>
            </m.li>
          )
        })}
      </ul>
    </m.nav>
  )
}
