import { m, useScroll, useTransform } from "motion/react"
import { ArrowRight, ChevronDown, Phone } from "lucide-react"
import { Link } from "react-router"
import { BasilLeaf, ChiliDoodle, HandArrow, PizzaSlice, RotatingBadge } from "@/components/decor/Decor"
import { HeroMenuPicker } from "@/components/home/HeroMenuPicker"
import { OpenStatus } from "@/components/layout/OpenStatus"
import { SmartImage } from "@/components/media/SmartImage"
import { Magnetic } from "@/components/motion/Magnetic"
import { SplitText } from "@/components/motion/SplitText"
import { buttonVariants } from "@/components/ui/button"
import { images } from "@/data/images"
import { site } from "@/data/site"
import { useIsSmallScreen, useReducedMotionSafe } from "@/hooks/useMotionPrefs"
import { EASE } from "@/lib/motion"
import { prefetchMenu } from "@/lib/routes"
import { cn } from "@/lib/utils"

const hero = images["cafe-hero"]

export function Hero() {
  const reduced = useReducedMotionSafe()
  const small = useIsSmallScreen()
  const { scrollY } = useScroll()
  const drift = !reduced && !small
  const yFar = useTransform(scrollY, [0, 800], [0, -160])
  const yNear = useTransform(scrollY, [0, 800], [0, -60])

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.8, ease: EASE },
  })

  return (
    <section
      aria-labelledby="hero-heading"
      className="on-dark relative isolate flex min-h-svh items-end overflow-hidden bg-oven text-cream short:min-h-[34rem]"
    >
      {/* LCP image: eager + high priority; slow Ken Burns zoom only when motion is welcome. */}
      <m.div
        className="absolute inset-0 -z-20"
        initial={reduced ? false : { scale: 1.14 }}
        animate={{ scale: 1 }}
        transition={{ duration: 14, ease: [0.16, 1, 0.3, 1] }}
      >
        <SmartImage asset={hero} alt={hero.alt ?? ""} sizes="100vw" priority className="size-full" />
      </m.div>

      {/* Oven-glow scrim: guarantees text contrast over the photo. */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(90%_70%_at_0%_100%,rgb(200_67_43/0.45),transparent_60%),radial-gradient(60%_50%_at_100%_100%,rgb(232_131_58/0.35),transparent_70%)]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-oven via-oven/70 to-oven/25" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-oven/85 via-oven/30 to-transparent" />

      {/* Floating ingredient doodles */}
      <m.div aria-hidden style={drift ? { y: yFar } : undefined} className="pointer-events-none absolute top-[18%] right-[8%] hidden md:block">
        <BasilLeaf className="size-20 rotate-12 text-basil/70 lg:size-24" />
      </m.div>
      <m.div aria-hidden style={drift ? { y: yNear } : undefined} className="pointer-events-none absolute top-[38%] right-[30%] hidden lg:block">
        <ChiliDoodle className="size-14 -rotate-12 text-tomato/80" />
      </m.div>
      <m.div aria-hidden style={drift ? { y: yFar } : undefined} className="pointer-events-none absolute top-[26%] left-[46%] hidden xl:block">
        <PizzaSlice className="size-12 rotate-[20deg] text-gold/60" />
      </m.div>

      <div className="shell relative pt-[calc(var(--header-h)+4rem)] pb-24 sm:pb-28 short:pt-24 short:pb-10">
        <m.div {...fade(0.15)} className="flex flex-wrap items-center gap-3">
          <p className="label text-gold">Nalagarh · Himachal Pradesh</p>
          <OpenStatus tone="dark" />
        </m.div>

        <h1 id="hero-heading" className="mt-6 font-display font-semibold short:mt-3">
          <SplitText
            immediate
            delay={0.25}
            lines={[
              <span key="a" className="text-[clamp(1.5rem,3.6vw,2.75rem)] font-normal tracking-[0.18em] text-cream/85 uppercase italic short:text-xl">
                The Pizza
              </span>,
              <span key="b" className="text-hero [font-variation-settings:'SOFT'_100,'opsz'_144] short:text-6xl">
                Stone <em className="font-medium text-gold">Café</em>
              </span>,
            ]}
          />
        </h1>

        <div className="relative mt-6 max-w-xl short:mt-3">
          <m.p {...fade(0.75)} className="font-hand text-3xl leading-tight text-gold sm:text-4xl short:text-2xl">
            {site.taglines[1]}
          </m.p>
          <HandArrow delay={1.1} className="absolute -bottom-12 left-[22rem] hidden h-16 w-32 rotate-[14deg] text-gold/80 lg:block short:hidden" />
          <m.p {...fade(0.9)} className="mt-3 text-lg text-cream/80 short:hidden">
            {site.taglines[0]}
          </m.p>
        </div>

        <HeroMenuPicker delay={1.05} />

        <m.div {...fade(1.4)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center short:mt-4">
          <Magnetic>
            <Link
              to="/menu"
              onPointerEnter={prefetchMenu}
              onFocus={prefetchMenu}
              className={cn(buttonVariants({ size: "lg" }), "shine w-full px-9 text-base sm:w-auto")}
            >
              Explore Menu <ArrowRight className="size-5" aria-hidden />
            </Link>
          </Magnetic>
          <a href={site.phoneHref} className={cn(buttonVariants({ variant: "outline-light", size: "lg" }), "backdrop-blur")}>
            <Phone aria-hidden /> {site.phone}
          </a>
          <p className="text-sm text-cream/75 sm:ml-3">Every order in {site.prepTime}</p>
        </m.div>
      </div>

      <RotatingBadge text={`${site.taglines[0]} · `} className="absolute right-[6%] bottom-24 hidden text-cream/85 lg:block" />

      <m.a
        href="#intro"
        aria-label="Scroll to introduction"
        className="absolute bottom-5 left-1/2 hidden size-11 -translate-x-1/2 items-center justify-center rounded-full text-cream/70 can-hover:text-gold sm:flex short:hidden"
        animate={reduced ? undefined : { y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
      >
        <ChevronDown className="size-6" aria-hidden />
      </m.a>
    </section>
  )
}
