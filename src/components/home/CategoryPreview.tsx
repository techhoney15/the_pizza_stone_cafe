import { motion } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router"
import { CategoryIcon } from "@/components/food/CategoryIcon"
import { SectionHeading } from "@/components/home/SectionHeading"
import { categories } from "@/data/categories"
import { images } from "@/data/images"
import { itemsByCategory } from "@/data/menu"
import { formatPrice, startingPrice } from "@/lib/menu"
import { cn } from "@/lib/utils"

const previews = categories.map((category) => {
  const items = itemsByCategory(category.id)
  return {
    category,
    count: items.length,
    from: Math.min(...items.map((i) => startingPrice(i.prices))),
  }
})

/** Bento layout: wide tiles for the headline categories, compact tiles for the rest. */
const spans: Record<string, string> = {
  pizza: "sm:col-span-2 sm:row-span-2",
  "hot-coffee": "lg:col-span-2",
  shakes: "lg:col-span-2",
}

export function CategoryPreview() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Explore"
          title="Something for every craving"
          description={`All ${categories.length} categories from our menu — pick one and dive in.`}
          className="mb-10 sm:mb-14"
        />

        <div className="grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 sm:auto-rows-[240px] lg:grid-cols-4">
          {previews.map(({ category, count, from }, i) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className={cn(spans[category.id])}
            >
              <Link
                to={`/menu?category=${category.id}`}
                className="group relative flex size-full overflow-hidden rounded-3xl bg-charcoal text-cream outline-none focus-visible:ring-3 focus-visible:ring-ring"
              >
                <img
                  src={images[category.image].src}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent transition-opacity duration-500 group-hover:from-charcoal" />
                <div className="relative mt-auto flex w-full items-end justify-between gap-3 p-5 sm:p-6">
                  <div>
                    <span className="mb-3 flex size-10 items-center justify-center rounded-full bg-cream/15 text-crust backdrop-blur">
                      <CategoryIcon name={category.icon} className="size-5" />
                    </span>
                    <h3 className={cn("font-semibold", category.id === "pizza" ? "text-4xl sm:text-5xl" : "text-2xl")}>
                      {category.name}
                    </h3>
                    <p className="mt-1 text-sm text-cream/70">
                      {count} items · from {formatPrice(from)}
                    </p>
                  </div>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-cream text-charcoal transition-all duration-500 group-hover:rotate-45 group-hover:bg-crust">
                    <ArrowUpRight className="size-5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
