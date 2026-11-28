import { ArrowRight } from "lucide-react"
import { Link } from "react-router"
import { CategoryIcon } from "@/components/food/CategoryIcon"
import { SectionHeading } from "@/components/home/SectionHeading"
import { SmartImage } from "@/components/media/SmartImage"
import { RevealGroup, RevealItem } from "@/components/motion/Reveal"
import { categories } from "@/data/categories"
import { images } from "@/data/images"
import { itemsByCategory } from "@/data/menu"
import { formatPrice, startingPrice } from "@/lib/menu"
import { prefetchMenu } from "@/lib/routes"
import { cn } from "@/lib/utils"

const previews = categories.map((category) => {
  const items = itemsByCategory(category.id)
  return { category, count: items.length, from: Math.min(...items.map((i) => startingPrice(i.prices))) }
})

/** Bento placement: big tile for pizza, wide tiles for coffee and shakes. */
const spans: Record<string, string> = {
  pizza: "sm:col-span-2 sm:row-span-2",
  "hot-coffee": "lg:col-span-2",
  shakes: "lg:col-span-2",
}

export function CategoryPreview() {
  return (
    <section aria-labelledby="categories-heading" className="section-y">
      <div className="shell">
        <SectionHeading
          id="categories-heading"
          eyebrow="Explore"
          title={
            <>
              Something for <em className="font-medium text-tomato-deep">every craving</em>
            </>
          }
          description={`All ${categories.length} categories from our menu — pick one and dive in.`}
          className="mb-10 sm:mb-14"
        />

        <RevealGroup as="ul" stagger={0.05} className="grid auto-rows-[13.5rem] grid-cols-1 gap-4 sm:auto-rows-[15rem] sm:grid-cols-2 lg:grid-cols-4">
          {previews.map(({ category, count, from }) => (
            <RevealItem as="li" key={category.id} className={cn(spans[category.id])}>
              <Link
                to={`/menu?category=${category.id}`}
                onPointerEnter={prefetchMenu}
                onFocus={prefetchMenu}
                className="group on-dark relative flex size-full overflow-hidden rounded-card bg-oven text-cream shadow-warm-md outline-none active:scale-[0.98] focus-visible:shadow-[var(--focus-ring)] transition-transform duration-300 ease-brand"
              >
                <SmartImage
                  asset={images[category.image]}
                  alt=""
                  sizes={category.id === "pizza" ? "(min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
                  className="absolute inset-0"
                  imgClassName="transition-transform duration-[1.2s] ease-brand group-can-hover:scale-110"
                />
                {/* Colour overlay warms from oven to tomato on hover */}
                <span className="absolute inset-0 bg-gradient-to-t from-oven/95 via-oven/45 to-oven/5 transition-opacity duration-500" aria-hidden />
                <span className="absolute inset-0 bg-gradient-to-t from-tomato-deep/80 via-tomato/30 to-transparent opacity-0 transition-opacity duration-500 group-can-hover:opacity-100" aria-hidden />

                <span className="relative mt-auto flex w-full items-end justify-between gap-3 p-5 sm:p-6">
                  <span>
                    <span className="mb-3 flex size-10 items-center justify-center rounded-full bg-cream/15 text-gold backdrop-blur [:root[data-lite]_&]:backdrop-blur-none">
                      <CategoryIcon name={category.icon} className="size-5" />
                    </span>
                    <span className={cn("block font-display leading-none font-medium italic", category.id === "pizza" ? "text-5xl sm:text-6xl" : "text-3xl")}>
                      {category.name}
                    </span>
                    <span className="mt-2 block text-sm text-cream/80">{count} items</span>
                  </span>
                  <span className="price flex shrink-0 rotate-[-5deg] items-center gap-1 rounded-tile bg-cream px-3 py-1 font-hand text-2xl leading-none whitespace-nowrap text-tomato-deep shadow-warm-md transition-transform duration-500 ease-brand group-can-hover:rotate-[2deg] sm:text-3xl">
                    from {formatPrice(from)}
                    <ArrowRight className="size-0 opacity-0 transition-all duration-500 ease-brand group-can-hover:size-5 group-can-hover:opacity-100 group-focus-visible:size-5 group-focus-visible:opacity-100" aria-hidden />
                  </span>
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
