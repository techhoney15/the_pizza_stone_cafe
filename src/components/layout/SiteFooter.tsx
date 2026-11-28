import { ArrowUpRight, Clock, MapPin, Phone, UserRound } from "lucide-react"
import { Link } from "react-router"
import { BasilLeaf, Squiggle, WaveEdge } from "@/components/decor/Decor"
import { OpenStatus } from "@/components/layout/OpenStatus"
import { categories } from "@/data/categories"
import { site } from "@/data/site"

export function SiteFooter() {
  return (
    <footer className="on-dark relative mt-[-1px] bg-oven text-cream">
      <WaveEdge className="absolute inset-x-0 bottom-full -mb-px text-oven" />
      <BasilLeaf className="pointer-events-none absolute top-16 right-[6%] hidden size-28 rotate-12 text-basil/40 lg:block" />

      <div className="shell pt-16 pb-10 sm:pt-20">
        <p
          aria-hidden
          className="font-display text-[clamp(3rem,12.5vw,10.5rem)] leading-[0.85] font-semibold tracking-[-0.04em] text-cream/95 [font-variation-settings:'SOFT'_100,'opsz'_144]"
        >
          Pizza Stone <em className="font-normal text-gold">Café</em>
        </p>
        <Squiggle className="mt-6 text-tomato" />

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr]">
          <section id="visit" aria-labelledby="visit-heading" className="scroll-mt-28">
            <h2 id="visit-heading" className="label text-gold">
              Visit
            </h2>
            <div className="mt-4 space-y-3 text-sm text-cream/80">
              <OpenStatus tone="dark" />
              <p className="flex max-w-xs items-start gap-2">
                <MapPin className="mt-1 size-4 shrink-0 text-gold" aria-hidden />
                <span>{site.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="size-4 shrink-0 text-gold" aria-hidden />
                {site.hours}
              </p>
              <p className="flex items-center gap-2">
                <UserRound className="size-4 shrink-0 text-gold" aria-hidden />
                <span>
                  Owner: <span className="font-semibold text-cream">{site.owner}</span>
                </span>
              </p>
              <a
                href={site.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex min-h-11 items-center gap-1.5 font-semibold text-cream"
              >
                Get directions <ArrowUpRight className="size-4" aria-hidden />
                <span className="sr-only">(opens Google Maps in a new tab)</span>
              </a>
            </div>
          </section>

          <section aria-labelledby="footer-menu-heading">
            <h2 id="footer-menu-heading" className="label text-gold">
              The menu
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 text-sm text-cream/80">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link to={`/menu?category=${c.id}`} className="link-underline inline-flex min-h-11 items-center hover:text-cream">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="order-heading">
            <h2 id="order-heading" className="label text-gold">
              Order
            </h2>
            <a
              href={site.phoneHref}
              className="link-underline mt-4 inline-flex min-h-11 items-center gap-3 font-display text-3xl text-cream sm:text-4xl"
            >
              <Phone className="size-6 text-gold" aria-hidden />
              <span className="price">{site.phone}</span>
            </a>
            <p className="mt-3 font-hand text-2xl text-gold">Every order takes {site.prepTime}</p>
          </section>
        </div>
      </div>

      <div className="border-t border-cream/10 pb-[env(safe-area-inset-bottom)]">
        <p className="shell py-6 text-xs leading-relaxed text-cream/70">
          © {new Date().getFullYear()} {site.name}. Prices in Indian Rupees. Photos marked “Real photo” are from our café on Google Maps;
          other food photos are representative, via Unsplash.
        </p>
      </div>
    </footer>
  )
}
