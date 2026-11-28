import { BasilLeaf, Squiggle } from "@/components/decor/Decor"
import { SmartImage } from "@/components/media/SmartImage"
import { CountUp } from "@/components/motion/CountUp"
import { Parallax } from "@/components/motion/Parallax"
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal"
import { categories } from "@/data/categories"
import { images } from "@/data/images"
import { itemsByCategory, menuItems } from "@/data/menu"
import { site } from "@/data/site"

const pizzaSizes = categories.find((c) => c.id === "pizza")?.priceLabels?.length ?? 0

/** Every number here is computed from the real menu data. */
const stats = [
  { value: menuItems.length, label: "Items on the menu" },
  { value: categories.length, label: "Menu categories" },
  { value: itemsByCategory("pizza").length, label: `Pizzas, each in ${pizzaSizes} sizes` },
  { value: null, text: "15–20", label: "Minutes per order" },
] as const

export function Intro() {
  return (
    <section id="intro" aria-labelledby="intro-heading" className="section-y relative scroll-mt-16 overflow-hidden">
      <BasilLeaf className="pointer-events-none absolute -top-6 -right-10 size-48 rotate-[200deg] text-basil/10" />

      <div className="shell grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        {/* Overlapping arch + blob photos */}
        <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <Parallax offset={30}>
            <Reveal>
              <SmartImage
                asset={images["cafe-paneer-pizzas-prep"]}
                alt={images["cafe-paneer-pizzas-prep"].alt ?? ""}
                sizes="(min-width: 1024px) 36vw, 90vw"
                className="mask-arch aspect-[4/5] w-[82%] shadow-warm-xl"
              />
            </Reveal>
          </Parallax>
          <Parallax offset={-50} className="absolute right-0 -bottom-10 w-[46%]">
            <Reveal delay={0.15}>
              <SmartImage
                asset={images["cafe-cappuccino"]}
                alt={images["cafe-cappuccino"].alt ?? ""}
                sizes="(min-width: 1024px) 18vw, 42vw"
                className="mask-blob aspect-square border-[6px] border-cream shadow-warm-lg"
              />
            </Reveal>
          </Parallax>
          <span className="absolute -top-4 left-[58%] rotate-[8deg] rounded-full bg-tomato-deep px-5 py-2 font-hand text-2xl text-cream shadow-warm-md">
            good vibes
          </span>
        </div>

        <div className="lg:col-span-7 lg:pl-10">
          <Reveal>
            <p className="label flex items-center gap-3 text-basil">
              <Squiggle className="h-2.5 w-10 text-tomato" /> Welcome to {site.name}
            </p>
            <h2 id="intro-heading" className="mt-4 text-h2 font-semibold text-oven">
              Great pizza, <em className="font-medium text-tomato-deep">good coffee</em> &amp; everything in between.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="measure mt-8 space-y-4 text-lg text-espresso-soft">
            <p className="drop-cap">
              Pull up a chair for pizzas in small, medium and large, burgers, sandwiches and wraps, fries and snacks, and
              salads.
            </p>
            <p>
              Pair them with a hot coffee or a frappuccino, cool off with a mojito or a shake, and finish with a chocolava
              or a brownie.
            </p>
            <p className="pt-2">
              <span className="font-hand text-3xl text-tomato-deep">{site.owner}</span>
              <span className="sr-only">, </span>
              <span className="label ml-3 text-basil">Owner</span>
            </p>
          </Reveal>

          <RevealGroup as="dl" className="mt-12 grid grid-cols-2 overflow-hidden rounded-card border border-crust bg-crust/60 sm:grid-cols-4 [&>*]:bg-parchment" stagger={0.08}>
            {stats.map((s) => (
              <RevealItem key={s.label} className="m-px px-4 py-5">
                <dt className="sr-only">{s.label}</dt>
                <dd className="price font-display text-4xl font-semibold text-tomato-deep">
                  {s.value === null ? s.text : <CountUp value={s.value} />}
                </dd>
                <dd className="mt-1 text-xs leading-snug text-espresso-soft" aria-hidden>
                  {s.label}
                </dd>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  )
}
