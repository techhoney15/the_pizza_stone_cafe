import { useState } from "react"
import { m, useMotionValueEvent, useScroll } from "motion/react"
import { Menu as MenuIcon, Phone } from "lucide-react"
import { NavLink, useLocation } from "react-router"
import { BrandMark } from "@/components/layout/BrandMark"
import { MobileNav } from "@/components/layout/MobileNav"
import { buttonVariants } from "@/components/ui/button"
import { Sheet, SheetTrigger } from "@/components/ui/sheet"
import { site } from "@/data/site"
import { NAV_LINKS, prefetchMenu } from "@/lib/routes"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const location = useLocation()
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  // Drawer state is tied to the URL it was opened on, so any navigation closes it.
  const here = location.pathname + location.search
  const [openOn, setOpenOn] = useState<string | null>(null)
  const drawerOpen = openOn === here

  useMotionValueEvent(scrollY, "change", (y) => {
    const next = y > 24
    if (next !== scrolled) setScrolled(next)
  })

  const overHero = location.pathname === "/" && !scrolled
  const linkTone = overHero ? "text-cream/85 can-hover:text-cream" : "text-espresso can-hover:text-tomato-deep"

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-(--z-header) pt-[env(safe-area-inset-top)] transition-[background-color,box-shadow] duration-500 ease-brand",
        overHero ? "on-dark bg-transparent" : "glass shadow-warm-md",
      )}
    >
      <div
        className={cn(
          "shell flex items-center justify-between gap-4 transition-[height] duration-500 ease-brand",
          scrolled ? "h-16" : "h-[4.5rem] md:h-20",
        )}
      >
        <BrandMark tone={overHero ? "light" : "dark"} compact={scrolled} />

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end
              onPointerEnter={link.to === "/menu" ? prefetchMenu : undefined}
              onFocus={link.to === "/menu" ? prefetchMenu : undefined}
              className={({ isActive }) =>
                cn(
                  "relative flex min-h-11 items-center rounded-full px-4 text-sm font-semibold transition-colors",
                  linkTone,
                  isActive && (overHero ? "text-gold" : "text-tomato-deep"),
                )
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <m.span layoutId="nav-underline" className="absolute inset-x-4 bottom-2 h-0.5 rounded-full bg-current" aria-hidden />
                  )}
                </>
              )}
            </NavLink>
          ))}
          <a href="#visit" className={cn("flex min-h-11 items-center rounded-full px-4 text-sm font-semibold transition-colors", linkTone)}>
            Visit
          </a>
          <a href={site.phoneHref} className={cn(buttonVariants({ variant: overHero ? "light" : "primary", size: "md" }), "shine ml-3")}>
            <Phone aria-hidden /> Call {site.phone}
          </a>
        </nav>

        <Sheet open={drawerOpen} onOpenChange={(open) => setOpenOn(open ? here : null)}>
          <SheetTrigger
            aria-label="Open navigation menu"
            className={cn(
              "flex size-11 items-center justify-center rounded-full border transition-[transform,color,border-color] active:scale-95 md:hidden",
              overHero ? "border-cream/35 text-cream" : "border-espresso/20 text-oven",
            )}
          >
            <MenuIcon className="size-5" aria-hidden />
          </SheetTrigger>
          <MobileNav onNavigate={() => setOpenOn(null)} />
        </Sheet>
      </div>
    </header>
  )
}
