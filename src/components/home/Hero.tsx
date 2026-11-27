import { motion } from "motion/react"
import { ArrowRight, ChevronDown, Clock, Phone } from "lucide-react"
import { Link } from "react-router"
import { buttonVariants } from "@/components/ui/button"
import { images } from "@/data/images"
import { site } from "@/data/site"
import { cn } from "@/lib/utils"

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section className="grain relative flex min-h-dvh items-end overflow-hidden bg-charcoal text-cream">
      <motion.img
        src={images["cafe-hero"].src}
        alt="Paneer pizza from The Pizza Stone Café"
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease }}
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/20 to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-4 pt-32 pb-20 sm:px-6 sm:pb-24 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease }}
          className="text-xs font-semibold tracking-[0.4em] text-crust uppercase sm:text-sm"
        >
          {site.taglines[1]}
        </motion.p>

        <h1 className="mt-5 font-heading leading-[0.9] font-semibold">
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9, ease }}
            className="block text-2xl font-normal tracking-[0.25em] text-cream/80 uppercase italic sm:text-3xl"
          >
            The Pizza
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.52, duration: 1, ease }}
            className="block text-[clamp(3.5rem,12vw,10rem)] tracking-tight"
          >
            Stone Café
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.8, ease }}
          className="mt-6 max-w-xl text-lg text-cream/80 sm:text-xl"
        >
          {site.taglines[0]}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8, ease }}
          className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <Link
            to="/menu"
            className={cn(
              buttonVariants({ size: "lg" }),
              "group h-14 rounded-full px-8 text-base shadow-[0_18px_40px_-12px_rgba(200,61,45,0.7)]",
            )}
          >
            Explore Menu
            <ArrowRight className="size-5! transition-transform group-hover:translate-x-1" />
          </Link>
          <a
            href={site.phoneHref}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-14 rounded-full border-cream/30 bg-cream/5 px-7 text-base text-cream backdrop-blur hover:bg-cream hover:text-charcoal",
            )}
          >
            <Phone /> {site.phone}
          </a>
          <span className="flex items-center gap-2 text-sm text-cream/70 sm:ml-4">
            <Clock className="size-4 text-crust" /> Every order in {site.prepTime}
          </span>
        </motion.div>
      </div>

      <motion.a
        href="#intro"
        aria-label="Scroll to introduction"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.4 }, y: { repeat: Infinity, duration: 2.2, ease: "easeInOut" } }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-cream/60 hover:text-crust sm:block"
      >
        <ChevronDown className="size-6" />
      </motion.a>
    </section>
  )
}
