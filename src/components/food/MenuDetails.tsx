import { useState } from "react"
import { m, useDragControls, type PanInfo } from "motion/react"
import { Clock, Info, Phone, X } from "lucide-react"
import { Link } from "react-router"
import { AddOnPanel } from "@/components/food/AddOnPanel"
import { DietMark } from "@/components/food/DietMark"
import { PriceList } from "@/components/food/PriceList"
import { RealPhotoBadge } from "@/components/food/RealPhotoBadge"
import { SizeSelector } from "@/components/food/SizeSelector"
import { SmartImage } from "@/components/media/SmartImage"
import { CountUp } from "@/components/motion/CountUp"
import { buttonVariants } from "@/components/ui/button"
import { Dialog, DialogClose, DialogDescription, DialogOverlay, DialogPopup, DialogPortal, DialogTitle } from "@/components/ui/dialog"
import { categoryById } from "@/data/categories"
import { images } from "@/data/images"
import { addOnsForCategory } from "@/data/menu"
import { site } from "@/data/site"
import { useIsSmallScreen } from "@/hooks/useMotionPrefs"
import { formatPrice, sizeName, spokenPrice } from "@/lib/menu"
import { EASE, STAGGER } from "@/lib/motion"
import { cn } from "@/lib/utils"
import type { MenuItem } from "@/types/menu.types"

interface MenuDetailsProps {
  item: MenuItem | null
  onOpenChange: (open: boolean) => void
}

/**
 * Item details. Centred modal on md+, bottom sheet (max 90dvh, swipe down to
 * dismiss, sticky call button) on mobile. Base UI provides the focus trap,
 * Escape to close, scroll lock and returning focus to the card that opened it.
 */
export function MenuDetails({ item, onOpenChange }: MenuDetailsProps) {
  return (
    <Dialog open={item !== null} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay />
        <DialogPopup
          className={cn(
            "fixed z-(--z-overlay) flex",
            // mobile: bottom sheet
            "inset-x-0 bottom-0 max-h-[90dvh]",
            // md+: centred modal
            "md:inset-auto md:top-1/2 md:left-1/2 md:max-h-[min(88dvh,46rem)] md:w-[min(60rem,calc(100vw-3rem))] md:-translate-x-1/2 md:-translate-y-1/2",
            "transition-[transform,opacity] duration-500 [transition-timing-function:var(--ease-spring)]",
            "data-starting-style:translate-y-full data-ending-style:translate-y-full data-ending-style:duration-300 data-ending-style:ease-brand",
            "md:data-starting-style:-translate-y-[46%] md:data-starting-style:scale-95 md:data-starting-style:opacity-0 md:data-ending-style:-translate-y-[48%] md:data-ending-style:scale-95 md:data-ending-style:opacity-0",
          )}
        >
          {item && <DetailsSheet key={item.id} item={item} onClose={() => onOpenChange(false)} />}
        </DialogPopup>
      </DialogPortal>
    </Dialog>
  )
}

function DetailsSheet({ item, onClose }: { item: MenuItem; onClose: () => void }) {
  const small = useIsSmallScreen()
  const dragControls = useDragControls()
  const category = categoryById[item.categoryId]
  const image = images[item.image]
  const addOns = addOnsForCategory(item.categoryId)
  const [sizeIndex, setSizeIndex] = useState(0)
  const multi = item.prices.length > 1
  const selected = item.prices[sizeIndex]

  const onDragEnd = (_: PointerEvent, info: PanInfo) => {
    if (info.offset.y > 120 || info.velocity.y > 700) onClose()
  }

  const stagger = (i: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: 0.12 + i * STAGGER.base, duration: 0.5, ease: EASE },
  })

  return (
    <m.div
      drag={small ? "y" : false}
      dragControls={dragControls}
      dragListener={false}
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0, bottom: 0.65 }}
      onDragEnd={onDragEnd}
      className="relative flex w-full flex-col overflow-hidden rounded-t-panel bg-cream text-espresso shadow-warm-xl md:grid md:grid-cols-[1.05fr_1fr] md:rounded-panel"
    >
      {/* Drag handle (mobile only) */}
      <div
        onPointerDown={(e) => dragControls.start(e)}
        className="absolute inset-x-0 top-0 z-10 flex h-7 touch-none justify-center pt-2.5 md:hidden"
        aria-hidden
      >
        <span className="h-1.5 w-12 rounded-full bg-cream/90 shadow-warm-sm" />
      </div>

      <DialogClose
        aria-label="Close details"
        className="absolute top-3 right-3 z-10 flex size-11 items-center justify-center rounded-full bg-cream/90 text-oven shadow-warm-md backdrop-blur transition-transform active:scale-95 can-hover:bg-cream"
      >
        <X className="size-5" aria-hidden />
      </DialogClose>

      <m.figure
        className="relative shrink-0 overflow-hidden"
        initial={{ scale: 1.08, opacity: 0.6 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE }}
        onPointerDown={(e) => small && dragControls.start(e)}
      >
        <SmartImage
          asset={image}
          alt={item.name}
          sizes="(min-width: 768px) 30rem, 100vw"
          className="aspect-[16/10] w-full md:aspect-auto md:h-full md:min-h-[26rem]"
        />
        {image.origin === "cafe" && <RealPhotoBadge className="absolute top-4 left-4" />}
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-oven/80 to-transparent px-4 pt-8 pb-2 text-right text-[0.65rem] text-cream/90">
          {image.origin === "cafe" ? (
            <>
              Real photo from our café ·{" "}
              <a href={image.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">
                {image.credit} on Google Maps
              </a>
            </>
          ) : (
            <>
              Representative photo ·{" "}
              <a href={image.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">
                {image.credit} / Unsplash
              </a>
            </>
          )}
        </figcaption>
      </m.figure>

      <div className="flex min-h-0 flex-col overflow-y-auto overscroll-contain">
        <div className="flex flex-col gap-5 p-6 sm:p-8">
          <m.div {...stagger(0)}>
            <Link to={`/menu?category=${category.id}`} onClick={onClose} className="label inline-flex min-h-6 items-center text-basil can-hover:text-tomato-deep">
              {category.name}
              {category.subtitle && ` (${category.subtitle})`}
            </Link>
            <div className="mt-1.5 flex items-start gap-2 pr-10">
              <DietMark diet={item.diet} className="mt-2.5" />
              <DialogTitle className="text-h3 leading-tight font-semibold sm:text-4xl">{item.name}</DialogTitle>
            </div>
            {item.portion && <p className="mt-1 text-sm font-medium text-espresso-soft">Portion: {item.portion}</p>}
          </m.div>

          <m.div {...stagger(1)}>
            {item.ingredients ? (
              <>
                <p className="label mb-2 text-espresso-soft">Toppings</p>
                <ul className="flex flex-wrap gap-1.5">
                  {item.ingredients.map((ing) => (
                    <li key={ing} className="rounded-full border border-basil/25 bg-basil/10 px-3 py-1 text-sm text-basil">
                      {ing}
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <DialogDescription className="text-sm">
                From the {category.name} menu at {site.name}.
              </DialogDescription>
            )}
          </m.div>

          <m.div {...stagger(2)} className="rounded-card bg-parchment p-4 ring-1 ring-crust/70">
            <p className="label mb-3 text-espresso-soft">{multi ? "Choose a size" : "Price"}</p>
            {multi ? (
              <>
                <SizeSelector options={item.prices} value={sizeIndex} onChange={setSizeIndex} layoutId={`size-${item.id}`} />
                <p className="mt-4 flex items-baseline gap-2" aria-live="polite">
                  <span className="label text-espresso-soft" aria-hidden>
                    {selected.label ? sizeName(selected.label) : ""}
                  </span>
                  <CountUp value={selected.amount} format={formatPrice} className="price font-display text-4xl font-semibold text-tomato-deep" />
                  <span className="sr-only">{spokenPrice(selected)}</span>
                </p>
                <PriceList prices={item.prices} className="mt-3 border-t border-crust/70 pt-3" />
              </>
            ) : (
              <PriceList prices={item.prices} size="lg" />
            )}
          </m.div>

          {item.clarification && (
            <m.p {...stagger(3)} className="flex items-start gap-2 rounded-tile bg-gold/15 p-3 text-sm">
              <Info className="mt-0.5 size-4 shrink-0 text-tomato-deep" aria-hidden />
              {item.clarification}
            </m.p>
          )}

          {addOns.map((group) => (
            <m.div key={group.id} {...stagger(4)}>
              <AddOnPanel group={group} compact />
            </m.div>
          ))}
        </div>

        <div className="sticky bottom-0 mt-auto flex flex-col gap-3 border-t border-crust/70 bg-cream/95 px-6 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="flex items-center gap-1.5 text-sm text-espresso-soft">
            <Clock className="size-4" aria-hidden /> Ready in {site.prepTime}
          </p>
          <a href={site.phoneHref} className={cn(buttonVariants({ size: "lg" }), "shine")}>
            <Phone aria-hidden /> Call {site.phone}
          </a>
        </div>
      </div>
    </m.div>
  )
}
