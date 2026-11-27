import { site } from "@/data/site"

const words = site.taglines.flatMap((t) => t.split(" • "))

/** Infinite tagline ribbon. Pure CSS animation; paused for reduced-motion users. */
export function TaglineMarquee() {
  const row = [...words, ...words]
  return (
    <div className="overflow-hidden border-y border-charcoal/10 bg-crust py-4 text-charcoal" aria-hidden>
      <div className="flex w-max animate-[marquee_38s_linear_infinite] gap-10 motion-reduce:animate-none">
        {[...row, ...row].map((w, i) => (
          <span key={i} className="flex items-center gap-10 font-heading text-2xl font-medium whitespace-nowrap italic sm:text-3xl">
            {w}
            <span className="text-tomato not-italic">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
