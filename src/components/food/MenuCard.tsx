import { SmartImage } from "@/components/media/SmartImage"
import { m } from "motion/react"
import { ArrowUpRight, Camera } from "lucide-react"
import { categoryById } from "@/data/categories"
import { images } from "@/data/images"
import { DietMark } from "@/components/food/DietMark"
import { PriceList } from "@/components/food/PriceList"
import { cn } from "@/lib/utils"
import type { MenuItem } from "@/types/menu.types"

interface MenuCardProps {
  item: MenuItem
  onSelect: (item: MenuItem) => void
  showCategory?: boolean
  className?: string
}

export function MenuCard({ item, onSelect, showCategory = false, className }: MenuCardProps) {
  const image = images[item.image]

  return (
    <m.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cn("group h-full", className)}
    >
      <button
        type="button"
        onClick={() => onSelect(item)}
        aria-label={`View details for ${item.name}`}
        className="flex h-full w-full flex-row overflow-hidden rounded-2xl min-[480px]:flex-col border border-border/70 bg-card text-left shadow-[0_1px_0_rgba(23,20,18,0.04)] transition-all duration-500 ease-out outline-none hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_24px_48px_-24px_rgba(23,20,18,0.35)] focus-visible:ring-3 focus-visible:ring-ring/60"
      >
        <div className="relative w-28 shrink-0 self-stretch overflow-hidden bg-secondary min-[480px]:aspect-[4/3] min-[480px]:w-auto min-[480px]:self-auto">
          <SmartImage asset={image} alt={item.name} sizes="(min-width: 1536px) 22vw, (min-width: 1024px) 30vw, (min-width: 480px) 46vw, 7rem" className="size-full" imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.07]" />
          <div className="absolute inset-0 bg-gradient-to-t from-oven/45 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />
          {image.origin === "cafe" && (
            <span className="absolute top-2 left-2 flex items-center gap-1 rounded-full bg-basil/90 p-1.5 text-[0.65rem] font-semibold tracking-wide text-cream uppercase shadow-sm backdrop-blur min-[480px]:top-3 min-[480px]:right-3 min-[480px]:left-auto min-[480px]:px-2.5 min-[480px]:py-1">
              <Camera className="size-3" aria-hidden />
              <span className="sr-only min-[480px]:not-sr-only">Real photo</span>
            </span>
          )}
          {item.portion && (
            <span className="absolute bottom-2 left-2 rounded-full bg-cream/95 px-2 py-0.5 text-[0.65rem] min-[480px]:top-3 min-[480px]:bottom-auto min-[480px]:left-3 min-[480px]:px-2.5 min-[480px]:py-1 min-[480px]:text-xs font-semibold text-oven shadow-sm backdrop-blur">
              {item.portion}
            </span>
          )}
          <span className="absolute right-3 bottom-3 flex size-9 translate-y-2 items-center justify-center rounded-full bg-cream text-oven opacity-0 shadow-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="size-4" />
          </span>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2 p-3.5 min-[480px]:gap-3 min-[480px]:p-4 sm:p-5">
          <div className="flex items-start gap-2">
            <DietMark diet={item.diet} className="mt-1.5" />
            <div className="min-w-0">
              {showCategory && (
                <p className="mb-0.5 text-[0.7rem] font-semibold tracking-[0.18em] text-basil uppercase">
                  {categoryById[item.categoryId].name}
                </p>
              )}
              <h3 className="text-base leading-snug font-semibold text-balance min-[480px]:text-lg">{item.name}</h3>
            </div>
          </div>

          {item.ingredients && (
            <p className="line-clamp-2 text-sm text-muted-foreground">{item.ingredients.join(" • ")}</p>
          )}

          <div className="mt-auto pt-1">
            <PriceList prices={item.prices} />
          </div>
        </div>
      </button>
    </m.article>
  )
}
