import { SmartImage } from "@/components/media/SmartImage"
import { motion } from "motion/react"
import { ArrowRight, Clock, Phone } from "lucide-react"
import { Link } from "react-router"
import { buttonVariants } from "@/components/ui/button"
import { images } from "@/data/images"
import { site } from "@/data/site"
import { cn } from "@/lib/utils"

const collage = ["cafe-mojito-lineup", "cafe-brownie-ice-cream", "cafe-cappuccino-trio", "cafe-sandwich-corn-mushroom"] as const

export function CallToAction() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative grid overflow-hidden rounded-[2rem] bg-tomato text-cream lg:grid-cols-[1.2fr_1fr]"
        >
          <div className="relative z-10 p-8 sm:p-12 lg:p-16">
            <p className="text-xs font-semibold tracking-[0.35em] text-cream/70 uppercase">Hungry?</p>
            <h2 className="mt-4 text-4xl leading-[1.05] font-semibold sm:text-6xl">
              Call us. We'll have it ready in <em className="text-oven">{site.prepTime}.</em>
            </h2>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={site.phoneHref}
                className={cn(buttonVariants({ size: "lg" }), "h-14 rounded-full bg-oven px-7 text-base text-cream hover:bg-oven/85")}
              >
                <Phone /> {site.phone}
              </a>
              <Link
                to="/menu"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "group h-14 rounded-full border-cream/40 bg-transparent px-7 text-base text-cream hover:bg-cream hover:text-tomato-deep",
                )}
              >
                Explore Menu <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <p className="mt-6 flex items-center gap-2 text-sm text-cream/80">
              <Clock className="size-4" /> Every order takes {site.prepTime}.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 p-2 lg:p-3" aria-hidden>
            {collage.map((key, i) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.08, duration: 0.6 }}
                className="aspect-square overflow-hidden rounded-2xl"
              >
                <SmartImage asset={images[key]} alt="" sizes="(min-width: 1024px) 20vw, 50vw" className="size-full" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
