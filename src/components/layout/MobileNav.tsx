import { m } from "motion/react"
import { ArrowUpRight, MapPin, Phone } from "lucide-react"
import { NavLink } from "react-router"
import { BasilLeaf } from "@/components/decor/Decor"
import { BrandMark } from "@/components/layout/BrandMark"
import { OpenStatus } from "@/components/layout/OpenStatus"
import { NAV_LINKS } from "@/lib/routes"
import { buttonVariants } from "@/components/ui/button"
import { SheetContent, SheetDescription, SheetFooter, SheetTitle } from "@/components/ui/sheet"
import { site } from "@/data/site"
import { EASE, STAGGER } from "@/lib/motion"
import { cn } from "@/lib/utils"

/** Contents of the mobile navigation drawer. */
export function MobileNav({ onNavigate }: { onNavigate: () => void }) {
  const item = (i: number) => ({
    initial: { opacity: 0, x: 24 },
    animate: { opacity: 1, x: 0 },
    transition: { delay: 0.12 + i * STAGGER.base, duration: 0.5, ease: EASE },
  })

  return (
    <SheetContent aria-describedby={undefined}>
      <SheetTitle className="sr-only">Navigation</SheetTitle>
      <SheetDescription className="sr-only">Site pages, opening hours and phone number</SheetDescription>
      <BrandMark className="mb-10 self-start" onClick={onNavigate} />

      <nav aria-label="Mobile" className="flex flex-col gap-1">
        {NAV_LINKS.map((link, i) => (
          <m.div key={link.to} {...item(i)}>
            <NavLink
              to={link.to}
              end
              onClick={onNavigate}
              className={({ isActive }) =>
                cn(
                  "flex min-h-14 items-center justify-between rounded-card px-4 font-display text-4xl transition-colors",
                  isActive ? "bg-oven text-cream" : "text-oven active:bg-parchment",
                )
              }
            >
              {link.label}
              <ArrowUpRight className="size-6 opacity-60" aria-hidden />
            </NavLink>
          </m.div>
        ))}
        <m.div {...item(NAV_LINKS.length)}>
          <a href="#visit" onClick={onNavigate} className="flex min-h-14 items-center justify-between rounded-card px-4 font-display text-4xl text-oven active:bg-parchment">
            Visit
            <ArrowUpRight className="size-6 opacity-60" aria-hidden />
          </a>
        </m.div>
      </nav>

      <m.div {...item(NAV_LINKS.length + 1)} className="mt-8 space-y-3 px-1 text-sm text-espresso-soft">
        <OpenStatus />
        <p className="flex items-start gap-2">
          <MapPin className="mt-0.5 size-4 shrink-0 text-tomato-deep" aria-hidden />
          {site.address}
        </p>
      </m.div>

      <BasilLeaf className="pointer-events-none absolute right-6 bottom-36 size-24 text-basil/15" />

      <SheetFooter>
        <a href={site.phoneHref} className={cn(buttonVariants({ size: "lg" }), "shine w-full")}>
          <Phone aria-hidden /> Call {site.phone}
        </a>
      </SheetFooter>
    </SheetContent>
  )
}
