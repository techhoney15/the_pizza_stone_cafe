import { useRef } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Link } from "react-router"
import { RealPhotoBadge } from "@/components/food/RealPhotoBadge"
import { SectionHeading } from "@/components/home/SectionHeading"
import { SmartImage } from "@/components/media/SmartImage"
import { RevealGroup, RevealItem } from "@/components/motion/Reveal"
import { TiltCard } from "@/components/motion/TiltCard"
import { buttonVariants } from "@/components/ui/button"
import { categoryById } from "@/data/categories"
import { images } from "@/data/images"
import { featuredItemIds } from "@/data/site"
import { formatPrice, getItem, spokenPrice, startingPrice } from "@/lib/menu"
import { prefetchMenu } from "@/lib/routes"
import { cn } from "@/lib/utils"
import type { MenuItem } from "@/types/menu.types"

const featured = featuredItemIds.map(getItem).filter((i): i is MenuItem => Boolean(i))

/** Snap carousel on phones/tablets, 4-column grid on desktop. */
export function FeaturedItems({ onSelect }: { onSelect: (item: MenuItem) => void }) {
  const track = useRef<HTMLDivElement>(null)
  const scrollBy = (dir: 1 | -1) => {
    const el = track.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" })
  }

  return (
    <section aria-labelledby="featured-heading" className="section-y warm-wash relative">
      <div className="shell">
        <SectionHeading
          id="featured-heading"
          eyebrow="Featured"
          title={
            <>
              Picked from <em className="font-medium text-tomato-deep">the menu</em>
            </>
          }
          description="A taste of what's on offer — tap any dish for sizes, prices and add-ons."
          className="mb-10 sm:mb-14"
        >
          <div className="flex items-center gap-2">
            <div className="hidden gap-2 sm:flex lg:hidden">
              <button type="button" onClick={() => scrollBy(-1)} aria-label="Previous dishes" className={cn(buttonVariants({ variant: "outline", size: "icon" }))}>
                <ArrowLeft aria-hidden />
              </button>
              <button type="button" onClick={() => scrollBy(1)} aria-label="Next dishes" className={cn(buttonVariants({ variant: "outline", size: "icon" }))}>
                <ArrowRight aria-hidden />
              </button>
            </div>
            <Link to="/menu" onPointerEnter={prefetchMenu} className={cn(buttonVariants({ variant: "outline" }), "group")}>
              Full menu <ArrowRight aria-hidden />
            </Link>
          </div>
        </SectionHeading>
      </div>

      <div
        ref={track}
        role="region"
        aria-label="Featured dishes"
        tabIndex={0}
        className="shell no-scrollbar snap-x snap-mandatory scroll-px-[var(--gutter)] overflow-x-auto pt-2 pb-6 outline-none focus-visible:shadow-[var(--focus-ring)] lg:overflow-visible"
      >
        <RevealGroup as="ul" stagger={0.07} className="flex gap-4 lg:grid lg:grid-cols-4 lg:gap-6">
          {featured.map((item) => (
            <RevealItem as="li" key={item.id} className="w-[78%] shrink-0 snap-start xs:w-[70%] sm:w-[44%] md:w-[36%] lg:w-auto">
              <FeaturedCard item={item} onSelect={onSelect} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}

function FeaturedCard({ item, onSelect }: { item: MenuItem; onSelect: (item: MenuItem) => void }) {
  const image = images[item.image]
  const multi = item.prices.length > 1
  const from = startingPrice(item.prices)

  return (
    <TiltCard>
      <button
        type="button"
        onClick={() => onSelect(item)}
        aria-label={`${item.name}, ${multi ? `from ${from} rupees` : spokenPrice(item.prices[0])}. View details`}
        className="group relative block h-full w-full rounded-card bg-cream text-left shadow-warm-md ring-1 ring-crust/60 transition-[box-shadow,transform] duration-500 ease-brand outline-none active:scale-[0.97] can-hover:shadow-warm-xl focus-visible:shadow-[var(--focus-ring)]"
      >
        <SmartImage
          asset={image}
          alt=""
          sizes="(min-width: 1024px) 22vw, (min-width: 640px) 40vw, 76vw"
          className="aspect-[4/5] rounded-t-card"
          imgClassName="transition-transform duration-700 ease-brand group-can-hover:scale-[1.08]"
        />
        {image.origin === "cafe" && <RealPhotoBadge className="absolute top-3 left-3" />}
        <span
          aria-hidden
          className="price absolute top-[calc(80%-2.25rem)] right-3 rotate-[-5deg] rounded-tile bg-cream px-3 py-1 font-hand text-3xl leading-none text-tomato-deep shadow-warm-md transition-transform duration-500 ease-brand group-can-hover:rotate-[2deg]"
        >
          {multi ? `from ${formatPrice(from)}` : formatPrice(from)}
        </span>
        <span className="block p-4 pt-5">
          <span className="label block text-basil">{categoryById[item.categoryId].name}</span>
          <span className="mt-1 block font-display text-xl leading-snug font-semibold text-oven">{item.name}</span>
        </span>
      </button>
    </TiltCard>
  )
}
