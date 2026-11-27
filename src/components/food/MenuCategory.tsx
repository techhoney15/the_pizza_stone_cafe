import { motion } from "motion/react"
import { AddOnPanel } from "@/components/food/AddOnPanel"
import { CategoryIcon } from "@/components/food/CategoryIcon"
import { MenuGrid } from "@/components/food/MenuGrid"
import { addOnsForCategory } from "@/data/menu"
import { images } from "@/data/images"
import type { MenuCategory as MenuCategoryType, MenuItem } from "@/types/menu.types"

interface MenuCategoryProps {
  category: MenuCategoryType
  items: MenuItem[]
  onSelect: (item: MenuItem) => void
  showAddOns?: boolean
}

/** A full menu section: banner heading, items and any add-ons printed with it. */
export function MenuCategory({ category, items, onSelect, showAddOns = true }: MenuCategoryProps) {
  const addOns = showAddOns ? addOnsForCategory(category.id) : []

  return (
    <motion.section
      id={category.id}
      aria-labelledby={`${category.id}-heading`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="scroll-mt-40"
    >
      <header className="relative mb-6 overflow-hidden rounded-3xl bg-charcoal text-cream sm:mb-8">
        <img
          src={images[category.image].src}
          alt=""
          loading="lazy"
          className="absolute inset-0 size-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 to-charcoal/20" />
        <div className="relative flex flex-wrap items-end justify-between gap-4 px-6 py-7 sm:px-9 sm:py-9">
          <div className="flex items-center gap-4">
            <span className="flex size-12 items-center justify-center rounded-full border border-crust/50 bg-crust/15 text-crust">
              <CategoryIcon name={category.icon} className="size-6" />
            </span>
            <div>
              <h2 id={`${category.id}-heading`} className="text-3xl font-semibold sm:text-4xl">
                {category.name}
              </h2>
              {category.subtitle && (
                <p className="mt-0.5 text-sm tracking-[0.2em] text-crust uppercase">({category.subtitle})</p>
              )}
            </div>
          </div>
          <div className="text-right text-sm text-cream/70">
            <p>
              {items.length} {items.length === 1 ? "item" : "items"}
            </p>
            {category.priceLabels && <p className="text-crust">Prices: {category.priceLabels.join(" / ")}</p>}
          </div>
        </div>
      </header>

      <MenuGrid items={items} onSelect={onSelect} />

      {addOns.map((group) => (
        <AddOnPanel key={group.id} group={group} className="mt-6" />
      ))}
    </motion.section>
  )
}
