import { SmartImage } from "@/components/media/SmartImage"
import { motion } from "motion/react"
import { ArrowRight } from "lucide-react"
import { Link } from "react-router"
import { SectionHeading } from "@/components/home/SectionHeading"
import { buttonVariants } from "@/components/ui/button"
import { categoryById } from "@/data/categories"
import { images } from "@/data/images"
import { addOnsForCategory, itemsByCategory } from "@/data/menu"
import { formatPrice } from "@/lib/menu"
import { cn } from "@/lib/utils"
import type { MenuItem } from "@/types/menu.types"

const pizzas = itemsByCategory("pizza")
const sizes = categoryById.pizza.priceLabels ?? []
const pizzaAddOns = addOnsForCategory("pizza")

/** Editorial price board for pizzas, mirroring the S / M / L columns of the printed menu. */
export function PizzaBoard({ onSelect }: { onSelect: (item: MenuItem) => void }) {
  return (
    <section className="relative overflow-hidden bg-oven py-20 text-cream sm:py-28">
      <div className="pointer-events-none absolute -top-40 -right-40 size-[520px] rounded-full bg-tomato/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.25fr] lg:gap-16 lg:px-8">
        <div className="flex flex-col">
          <SectionHeading
            tone="light"
            eyebrow="The pizza board"
            title={
              <>
                {pizzas.length} pizzas.
                <br />
                <em className="text-gold">Three sizes.</em>
              </>
            }
            description="Every pizza comes small, medium or large — choose your size and add extra cheese or toppings."
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-10 hidden aspect-square max-w-md overflow-hidden rounded-full border-8 border-cream/5 lg:block"
          >
            <SmartImage asset={images["cafe-cheese-pizza"]} alt={images["cafe-cheese-pizza"].alt ?? ""} sizes="448px" className="size-full" />
          </motion.div>
        </div>

        <div>
          <div className="overflow-hidden rounded-3xl border border-cream/10 bg-cream/[0.03] backdrop-blur">
            <table className="w-full text-left">
              <caption className="sr-only">Pizza prices by size</caption>
              <thead>
                <tr className="border-b border-cream/10 text-xs tracking-[0.25em] text-gold uppercase">
                  <th scope="col" className="px-4 py-4 font-semibold sm:px-6">Pizza</th>
                  {sizes.map((s) => (
                    <th key={s} scope="col" className="w-14 px-2 py-4 text-right font-semibold sm:w-20 sm:px-4">
                      {s}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pizzas.map((p) => (
                  <tr
                    key={p.id}
                    onClick={() => onSelect(p)}
                    className="group cursor-pointer border-b border-cream/5 transition-colors last:border-0 hover:bg-cream/[0.06]"
                  >
                    <th scope="row" className="px-4 py-3.5 font-normal sm:px-6">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          onSelect(p)
                        }}
                        className="text-left outline-none focus-visible:underline"
                      >
                        <span className="block font-display text-lg font-medium transition-colors group-hover:text-gold sm:text-xl">
                          {p.name}
                        </span>
                        <span className="mt-0.5 block text-xs text-cream/50">{p.ingredients?.join(" • ")}</span>
                      </button>
                    </th>
                    {p.prices.map((price) => (
                      <td key={price.label} className="px-2 py-3.5 text-right font-display text-lg tabular-nums sm:px-4">
                        {formatPrice(price.amount)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {pizzaAddOns.map((group) => (
            <div key={group.id} className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-dashed border-gold/40 px-5 py-4 text-sm">
              <span className="font-semibold tracking-[0.2em] text-gold uppercase">{group.title}</span>
              {group.items.map((a) => (
                <span key={a.id} className="text-cream/80">
                  {a.name}{" "}
                  <span className="font-display text-cream tabular-nums">{a.prices.map((p) => formatPrice(p.amount)).join(" / ")}</span>
                </span>
              ))}
            </div>
          ))}

          <Link
            to="/menu?category=pizza"
            className={cn(buttonVariants({ size: "lg" }), "group mt-8 h-12 rounded-full px-6 text-base")}
          >
            See pizzas <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
