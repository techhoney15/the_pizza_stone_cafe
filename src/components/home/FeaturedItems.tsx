import { ArrowRight } from "lucide-react"
import { Link } from "react-router"
import { MenuGrid } from "@/components/food/MenuGrid"
import { SectionHeading } from "@/components/home/SectionHeading"
import { buttonVariants } from "@/components/ui/button"
import { featuredItemIds } from "@/data/site"
import { getItem } from "@/lib/menu"
import { cn } from "@/lib/utils"
import type { MenuItem } from "@/types/menu.types"

const featured = featuredItemIds.map(getItem).filter((i): i is MenuItem => Boolean(i))

export function FeaturedItems({ onSelect }: { onSelect: (item: MenuItem) => void }) {
  return (
    <section className="bg-secondary/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured"
          title="Favourites from the menu"
          description="A taste of what's cooking — tap any dish for sizes and prices."
          className="mb-10 sm:mb-14"
        >
          <Link to="/menu" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "group h-11 rounded-full border-charcoal/20 px-5")}>
            Full menu <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </SectionHeading>
        <MenuGrid items={featured} onSelect={onSelect} showCategory />
      </div>
    </section>
  )
}
