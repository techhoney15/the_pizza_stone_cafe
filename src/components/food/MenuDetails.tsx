import { SmartImage } from "@/components/media/SmartImage"
import { Clock, Info, Phone } from "lucide-react"
import { Link } from "react-router"
import { AddOnPanel } from "@/components/food/AddOnPanel"
import { DietMark } from "@/components/food/DietMark"
import { PriceList } from "@/components/food/PriceList"
import { buttonVariants } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { categoryById } from "@/data/categories"
import { images } from "@/data/images"
import { addOnsForCategory } from "@/data/menu"
import { site } from "@/data/site"
import { cn } from "@/lib/utils"
import type { MenuItem } from "@/types/menu.types"

interface MenuDetailsProps {
  item: MenuItem | null
  onOpenChange: (open: boolean) => void
}

export function MenuDetails({ item, onOpenChange }: MenuDetailsProps) {
  return (
    <Dialog open={item !== null} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92dvh] gap-0 overflow-y-auto rounded-3xl bg-cream p-0 ring-gold/30 sm:max-w-3xl">
        {item && <DetailsBody item={item} />}
      </DialogContent>
    </Dialog>
  )
}

function DetailsBody({ item }: { item: MenuItem }) {
  const category = categoryById[item.categoryId]
  const image = images[item.image]
  const addOns = addOnsForCategory(item.categoryId)

  return (
    <div className="grid md:grid-cols-[1.05fr_1fr]">
      <figure className="relative aspect-[4/3] overflow-hidden md:aspect-auto md:min-h-full">
        <SmartImage asset={image} alt={item.name} sizes="(min-width: 768px) 400px, 100vw" className="size-full" />
        <figcaption className="absolute right-3 bottom-2 left-3 text-right text-[0.6rem] text-cream/85 drop-shadow">
          {image.origin === "cafe" ? (
            <>
              Real photo from our café ·{" "}
              <a href={image.sourceUrl} target="_blank" rel="noreferrer" className="underline-offset-2 hover:underline">
                {image.credit} on Google Maps
              </a>
            </>
          ) : (
            <>
              Representative photo ·{" "}
              <a href={image.sourceUrl} target="_blank" rel="noreferrer" className="underline-offset-2 hover:underline">
                {image.credit} / Unsplash
              </a>
            </>
          )}
        </figcaption>
      </figure>

      <div className="flex flex-col gap-5 p-6 sm:p-8">
        <div>
          <Link
            to={`/menu?category=${category.id}`}
            className="text-xs font-semibold tracking-[0.2em] text-basil uppercase hover:text-tomato-deep"
          >
            {category.name}
            {category.subtitle && ` (${category.subtitle})`}
          </Link>
          <div className="mt-1.5 flex items-start gap-2 pr-8">
            <DietMark diet={item.diet} className="mt-2" />
            <DialogTitle className="text-3xl leading-tight font-semibold">{item.name}</DialogTitle>
          </div>
          {item.portion && <p className="mt-1 text-sm font-medium text-muted-foreground">Portion: {item.portion}</p>}
        </div>

        {item.ingredients ? (
          <div>
            <p className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">Toppings</p>
            <ul className="flex flex-wrap gap-1.5">
              {item.ingredients.map((ing) => (
                <li key={ing} className="rounded-full border border-basil/30 bg-basil/10 px-3 py-1 text-sm text-basil">
                  {ing}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <DialogDescription className="text-sm text-muted-foreground">
            From the {category.name} menu at {site.name}.
          </DialogDescription>
        )}

        <div className="rounded-2xl bg-card p-4 ring-1 ring-border">
          <p className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">Price</p>
          <PriceList prices={item.prices} size="lg" />
        </div>

        {item.clarification && (
          <p className="flex items-start gap-2 rounded-xl bg-gold/10 p-3 text-sm text-espresso">
            <Info className="mt-0.5 size-4 shrink-0 text-gold" />
            {item.clarification}
          </p>
        )}

        {addOns.map((group) => (
          <AddOnPanel key={group.id} group={group} className="p-4 sm:p-4" />
        ))}

        <div className="mt-auto flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Clock className="size-4" /> Ready in {site.prepTime}
          </p>
          <a href={site.phoneHref} className={cn(buttonVariants({ size: "lg" }), "h-11 rounded-full px-5")}>
            <Phone /> Call {site.phone}
          </a>
        </div>
      </div>
    </div>
  )
}
