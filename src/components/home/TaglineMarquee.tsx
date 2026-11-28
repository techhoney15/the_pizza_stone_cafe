import { Marquee } from "@/components/motion/Marquee"
import { site } from "@/data/site"

const words = site.taglines.flatMap((t) => t.split(" • "))

/** Tomato tagline ribbon. Decorative (the taglines also appear in the hero and footer). */
export function TaglineMarquee() {
  return (
    <div className="relative z-10 -my-px bg-tomato-deep py-4 text-cream shadow-warm-md">
      <Marquee duration={36}>
        {words.map((w, i) => (
          <span key={i} className="flex items-center gap-8 pr-8 font-display text-2xl font-medium whitespace-nowrap italic sm:text-3xl">
            {w}
            <span className="text-gold not-italic">✦</span>
          </span>
        ))}
      </Marquee>
    </div>
  )
}
