import { useState } from "react"
import { ArrowRight } from "lucide-react"
import { Link } from "react-router"
import { RotatingBadge } from "@/components/decor/Decor"
import { SizeSelector } from "@/components/food/SizeSelector"
import { SectionHeading } from "@/components/home/SectionHeading"
import { SmartImage } from "@/components/media/SmartImage"
import { CountUp } from "@/components/motion/CountUp"
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal"
import { buttonVariants } from "@/components/ui/button"
import { categoryById } from "@/data/categories"
import { images } from "@/data/images"
import { addOnsForCategory, itemsByCategory } from "@/data/menu"
import { site } from "@/data/site"
import { formatPrice, sizeName, spokenPrice } from "@/lib/menu"
import { prefetchMenu } from "@/lib/routes"
import { cn } from "@/lib/utils"
import type { MenuItem } from "@/types/menu.types"

const pizzas = itemsByCategory("pizza")
const sizeLabels = categoryById.pizza.priceLabels ?? []
const pizzaAddOns = addOnsForCategory("pizza")
// Toggle options are the size columns printed on the menu; each row shows its own price.
const sizeOptions = sizeLabels.map((label) => ({ label }))

/** Chalkboard price board for pizzas, with an S / M / L toggle and count-up prices. */
export function PizzaBoard({ onSelect }: { onSelect: (item: MenuItem) => void }) {
  const [sizeIndex, setSizeIndex] = useState(0)
  const label = sizeLabels[sizeIndex]

  return (
    <section aria-labelledby="board-heading" className="on-dark section-y chalkboard relative overflow-hidden text-cream">
      <div className="pointer-events-none absolute -top-40 -right-40 size-[32rem] rounded-full bg-tomato/20 blur-3xl [:root[data-lite]_&]:hidden" />

      <div className="shell relative grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div className="flex flex-col">
          <SectionHeading
            id="board-heading"
            tone="light"
            eyebrow="The pizza board"
            title={
              <>
                {pizzas.length} pizzas.
                <br />
                <em className="font-medium text-gold">{sizeLabels.length} sizes.</em>
              </>
            }
            description="Every pizza comes small, medium or large — pick a size to compare, then tap a pizza for the details."
          />
          <Reveal delay={0.15} className="relative mx-auto mt-10 w-64 self-start sm:w-80 lg:mx-0 lg:mt-12 lg:w-full lg:max-w-md">
            <SmartImage
              asset={images["cafe-paneer-pizza"]}
              alt={images["cafe-paneer-pizza"].alt ?? ""}
              sizes="(min-width: 1024px) 28rem, (min-width: 640px) 20rem, 16rem"
              className="aspect-square rounded-full border-8 border-cream/5 shadow-warm-xl"
            />
            <RotatingBadge
              text={`${site.taglines[1]} · `}
              className="absolute -right-4 -bottom-4 size-24 rounded-full bg-oven/80 p-1 text-gold sm:-right-6 sm:size-32"
            />
          </Reveal>
        </div>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-hand text-3xl text-gold">pick a size →</p>
            <SizeSelector options={sizeOptions} value={sizeIndex} onChange={setSizeIndex} layoutId="board-size" tone="dark" />
          </div>

          <RevealGroup as="ul" stagger={0.05} className="mt-6 rounded-panel border border-cream/10 bg-cream/[0.03] px-5 sm:px-8">
            {pizzas.map((p) => {
              const price = p.prices.find((x) => x.label === label) ?? p.prices[0]
              return (
                <RevealItem as="li" key={p.id} className="border-b border-dashed border-cream/15 last:border-0">
                  <button
                    type="button"
                    onClick={() => onSelect(p)}
                    className="group flex w-full items-center gap-4 py-4 text-left outline-none focus-visible:shadow-[var(--focus-ring)] active:opacity-80"
                    aria-label={`${p.name}, ${spokenPrice(price)}. View details`}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline gap-3">
                        <span className="font-display text-lg font-medium transition-colors group-can-hover:text-gold sm:text-xl">{p.name}</span>
                        <span className="leader hidden text-cream sm:block" aria-hidden />
                      </span>
                      <span className="mt-0.5 block text-xs text-cream/60">{p.ingredients?.join(" • ")}</span>
                    </span>
                    <span className="flex shrink-0 flex-col items-end" aria-hidden>
                      <span className="label text-[0.6rem] text-cream/50">{sizeName(price.label ?? "")}</span>
                      <CountUp value={price.amount} format={formatPrice} className="price font-display text-2xl font-semibold text-gold" />
                    </span>
                  </button>
                </RevealItem>
              )
            })}
          </RevealGroup>

          {pizzaAddOns.map((group) => (
            <div key={group.id} className="mt-5 rounded-card border border-dashed border-gold/40 px-5 py-4 text-sm">
              <p className="label text-gold">{group.title}</p>
              <ul className="mt-2 flex flex-wrap gap-x-8 gap-y-2 text-cream/85">
                {group.items.map((a) => (
                  <li key={a.id}>
                    {a.name}{" "}
                    <span className="price font-display text-cream" aria-hidden>
                      {a.prices.map((x) => `${x.label ? `${x.label} ` : ""}${formatPrice(x.amount)}`).join(" · ")}
                    </span>
                    <span className="sr-only">{a.prices.map((x) => spokenPrice(x)).join("; ")}</span>
                  </li>
                ))}
              </ul>
              {group.clarification && <p className="mt-2 text-xs text-cream/60">{group.clarification}</p>}
            </div>
          ))}

          <Link to="/menu?category=pizza" onPointerEnter={prefetchMenu} className={cn(buttonVariants({ variant: "light", size: "lg" }), "shine mt-8")}>
            See all pizzas <ArrowRight aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  )
}
