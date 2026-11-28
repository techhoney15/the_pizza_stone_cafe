import { ArrowRight, Clock, Phone } from "lucide-react"
import { Link } from "react-router"
import { BasilLeaf, ChiliDoodle, PizzaSlice } from "@/components/decor/Decor"
import { SmartImage } from "@/components/media/SmartImage"
import { Magnetic } from "@/components/motion/Magnetic"
import { Parallax } from "@/components/motion/Parallax"
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal"
import { buttonVariants } from "@/components/ui/button"
import { images } from "@/data/images"
import { site } from "@/data/site"
import { prefetchMenu } from "@/lib/routes"
import { cn } from "@/lib/utils"

const collage = ["cafe-mojito-lineup", "cafe-brownie-ice-cream", "cafe-cappuccino-trio", "cafe-sandwich-corn-mushroom"] as const

/** Full-width oven-glow call to action with a pulsing call button. */
export function CallToAction() {
  return (
    <section aria-labelledby="cta-heading" className="on-dark oven-glow relative isolate mb-[var(--section-y)] overflow-hidden text-cream">
      <Parallax offset={40} className="pointer-events-none absolute top-10 left-[4%] -z-10 hidden md:block">
        <BasilLeaf className="size-24 -rotate-12 text-basil/60" />
      </Parallax>
      <Parallax offset={-60} className="pointer-events-none absolute right-[42%] bottom-10 -z-10 hidden lg:block">
        <ChiliDoodle className="size-16 text-ember/70" />
      </Parallax>
      <Parallax offset={70} className="pointer-events-none absolute top-1/3 right-[3%] -z-10 hidden md:block">
        <PizzaSlice className="size-14 rotate-12 text-gold/60" />
      </Parallax>

      <div className="shell section-y grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
        <Reveal>
          <p className="font-hand text-3xl text-gold">Hungry?</p>
          <h2 id="cta-heading" className="mt-3 text-h2 font-semibold">
            Call us — it's ready in <em className="font-medium text-gold">{site.prepTime}.</em>
          </h2>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Magnetic className="pulse-halo rounded-full">
              <a href={site.phoneHref} className={cn(buttonVariants({ variant: "light", size: "lg" }), "w-full px-8 sm:w-auto")}>
                <Phone aria-hidden /> Call {site.phone}
              </a>
            </Magnetic>
            <Link
              to="/menu"
              onPointerEnter={prefetchMenu}
              className={cn(buttonVariants({ variant: "outline-light", size: "lg" }), "group")}
            >
              Explore Menu <ArrowRight aria-hidden />
            </Link>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-cream/80">
            <Clock className="size-4" aria-hidden /> {site.hours}
          </p>
        </Reveal>

        <RevealGroup className="grid grid-cols-2 gap-3" stagger={0.08}>
          {collage.map((key, i) => (
            <RevealItem key={key} className={cn(i % 2 === 1 && "translate-y-8")}>
              <SmartImage
                asset={images[key]}
                alt={images[key].alt ?? ""}
                sizes="(min-width: 1024px) 20vw, 45vw"
                className={cn("aspect-square shadow-warm-xl", i === 0 ? "mask-arch" : "rounded-card")}
              />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
