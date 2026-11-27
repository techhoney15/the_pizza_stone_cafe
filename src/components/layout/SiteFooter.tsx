import { Clock, MapPin, Phone } from "lucide-react"
import { Link } from "react-router"
import { BrandMark } from "@/components/layout/BrandMark"
import { categories } from "@/data/categories"
import { site } from "@/data/site"

export function SiteFooter() {
  return (
    <footer className="grain bg-charcoal text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div>
          <BrandMark tone="light" />
          <p className="mt-4 max-w-xs text-sm text-cream/60">{site.taglines[0]}</p>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 flex max-w-xs items-start gap-2 text-sm text-cream/75 transition-colors hover:text-crust"
          >
            <MapPin className="mt-0.5 size-4 shrink-0 text-crust" /> {site.address}
          </a>
          <p className="mt-2 flex items-center gap-2 text-sm text-cream/75">
            <Clock className="size-4 text-crust" /> {site.hours}
          </p>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold tracking-[0.2em] text-crust uppercase">Menu</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-cream/75">
            {categories.map((c) => (
              <li key={c.id}>
                <Link to={`/menu?category=${c.id}`} className="transition-colors hover:text-crust">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold tracking-[0.2em] text-crust uppercase">Order</h2>
          <a href={site.phoneHref} className="flex items-center gap-2 font-heading text-2xl transition-colors hover:text-crust">
            <Phone className="size-5 text-crust" /> {site.phone}
          </a>
          <p className="mt-3 flex items-center gap-2 text-sm text-cream/60">
            <Clock className="size-4" /> Every order takes {site.prepTime}
          </p>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-cream/40 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} {site.name}. Prices in Indian Rupees. Photos marked “Real photo” are from our café on Google Maps; other food photos are representative, via Unsplash.
        </p>
      </div>
    </footer>
  )
}
