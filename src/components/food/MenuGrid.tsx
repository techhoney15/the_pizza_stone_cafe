import { AnimatePresence } from "motion/react"
import { MenuCard } from "@/components/food/MenuCard"
import { cn } from "@/lib/utils"
import type { MenuItem } from "@/types/menu.types"

interface MenuGridProps {
  items: MenuItem[]
  onSelect: (item: MenuItem) => void
  showCategory?: boolean
  className?: string
}

export function MenuGrid({ items, onSelect, showCategory, className }: MenuGridProps) {
  return (
    <div className={cn("grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 min-[480px]:gap-4 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4", className)}>
      <AnimatePresence mode="popLayout">
        {items.map((item) => (
          <MenuCard key={item.id} item={item} onSelect={onSelect} showCategory={showCategory} />
        ))}
      </AnimatePresence>
    </div>
  )
}
