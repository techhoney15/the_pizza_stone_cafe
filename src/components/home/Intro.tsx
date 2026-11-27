import { SmartImage } from "@/components/media/SmartImage"
import { motion } from "motion/react"
import { categories } from "@/data/categories"
import { images } from "@/data/images"
import { itemsByCategory, menuItems } from "@/data/menu"
import { site } from "@/data/site"

const pizzaCount = itemsByCategory("pizza").length

const stats = [
  { value: menuItems.length, label: "Items on the menu" },
  { value: categories.length, label: "Categories" },
  { value: pizzaCount, label: "Pizzas in S · M · L" },
  { value: "15–20", label: "Minutes per order" },
]

export function Intro() {
  return (
    <section id="intro" className="relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] sm:aspect-[16/10] lg:aspect-[4/5] shadow-[0_40px_80px_-40px_rgba(23,20,18,0.6)]">
            <SmartImage asset={images["cafe-paneer-pizzas-prep"]} alt={images["cafe-paneer-pizzas-prep"].alt ?? ""} sizes="(min-width: 1024px) 45vw, 100vw" className="size-full" />
          </div>
          <div className="absolute -right-4 -bottom-6 w-44 overflow-hidden rounded-2xl border-4 border-cream shadow-xl sm:-right-8 sm:w-56">
            <SmartImage asset={images["cafe-cappuccino"]} alt={images["cafe-cappuccino"].alt ?? ""} sizes="224px" className="aspect-square size-full" />
          </div>
          <span className="absolute -top-5 -left-3 rotate-[-6deg] rounded-full bg-tomato px-5 py-2 font-display text-lg text-cream italic shadow-lg">
            Good vibes
          </span>
        </motion.div>

        <div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-semibold tracking-[0.35em] text-basil uppercase"
          >
            Welcome to {site.name}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-4 text-4xl leading-[1.05] font-semibold text-balance sm:text-6xl"
          >
            Great pizza, <em className="text-tomato-deep">good coffee</em> &amp; everything in between.
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-6 space-y-4 text-lg text-muted-foreground"
          >
            <p>
              Pull up a chair for pizzas in small, medium and large, burgers, sandwiches and wraps, fries and snacks, and
              salads.
            </p>
            <p>
              Pair them with a hot coffee or a frappuccino, cool off with a mojito or a shake, and finish with a chocolava
              or a brownie.
            </p>
          </motion.div>

          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i }}
                className="bg-card px-4 py-5"
              >
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl font-semibold text-tomato-deep tabular-nums">{s.value}</dd>
                <dd className="mt-1 text-xs text-muted-foreground">{s.label}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
