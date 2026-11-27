import { useEffect, useState } from "react"
import { Menu as MenuIcon, Phone } from "lucide-react"
import { NavLink, useLocation } from "react-router"
import { BrandMark } from "@/components/layout/BrandMark"
import { buttonVariants } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { site } from "@/data/site"
import { cn } from "@/lib/utils"

const links = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
]

export function SiteHeader() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const overHero = pathname === "/" && !scrolled

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-500",
        overHero ? "bg-transparent py-5" : "border-b border-border/60 bg-cream/85 py-3 shadow-[0_8px_30px_-20px_rgba(23,20,18,0.4)] backdrop-blur-xl",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <BrandMark tone={overHero ? "light" : "dark"} />

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end
              className={({ isActive }) =>
                cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  overHero ? "text-cream/85 hover:text-cream" : "text-ink hover:text-tomato",
                  isActive && (overHero ? "text-crust" : "text-tomato"),
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href={site.phoneHref}
            className={cn(
              buttonVariants({ size: "lg" }),
              "ml-3 h-10 rounded-full px-5",
              overHero && "bg-cream text-charcoal hover:bg-crust",
            )}
          >
            <Phone /> {site.phone}
          </a>
        </nav>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            aria-label="Open navigation"
            className={cn(
              "flex size-10 items-center justify-center rounded-full border transition-colors md:hidden",
              overHero ? "border-cream/30 text-cream" : "border-border text-charcoal",
            )}
          >
            <MenuIcon className="size-5" />
          </SheetTrigger>
          <SheetContent side="right" className="w-[82%] bg-cream p-6">
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <BrandMark className="mb-6" onClick={() => setOpen(false)} />
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn("rounded-xl px-3 py-3 font-heading text-2xl", isActive ? "bg-charcoal text-cream" : "text-charcoal hover:bg-secondary")
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <a href={site.phoneHref} className={cn(buttonVariants({ size: "lg" }), "mt-auto h-12 rounded-full text-base")}>
              <Phone /> Call {site.phone}
            </a>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
