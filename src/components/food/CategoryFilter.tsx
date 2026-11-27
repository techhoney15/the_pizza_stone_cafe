import { motion } from "motion/react"
import { LayoutGrid } from "lucide-react"
import { CategoryIcon } from "@/components/food/CategoryIcon"
import { categories } from "@/data/categories"
import { cn } from "@/lib/utils"
import type { CategoryId } from "@/types/menu.types"

export type CategoryFilterValue = CategoryId | "all"

interface CategoryFilterProps {
  value: CategoryFilterValue
  onChange: (value: CategoryFilterValue) => void
  counts?: Partial<Record<CategoryFilterValue, number>>
}

const options = [
  { id: "all" as const, name: "All" },
  ...categories.map((c) => ({ id: c.id, name: c.name, icon: c.icon })),
]

/** Horizontally scrollable category pills with an animated active indicator. */
export function CategoryFilter({ value, onChange, counts }: CategoryFilterProps) {
  return (
    <nav aria-label="Menu categories" className="no-scrollbar -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <ul className="flex w-max gap-2 py-1">
        {options.map((opt) => {
          const active = value === opt.id
          const count = counts?.[opt.id]
          return (
            <li key={opt.id}>
              <button
                type="button"
                onClick={() => onChange(opt.id)}
                aria-pressed={active}
                className={cn(
                  "relative flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/60",
                  active
                    ? "border-oven text-cream"
                    : "border-border bg-card text-espresso hover:border-gold hover:text-oven",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="category-pill"
                    className="absolute inset-0 -z-0 rounded-full bg-oven"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {"icon" in opt ? (
                    <CategoryIcon name={opt.icon} className={cn("size-4", active ? "text-gold" : "text-basil")} />
                  ) : (
                    <LayoutGrid className={cn("size-4", active ? "text-gold" : "text-basil")} />
                  )}
                  {opt.name}
                  {count !== undefined && (
                    <span className={cn("text-xs tabular-nums", active ? "text-cream/60" : "text-muted-foreground")}>
                      {count}
                    </span>
                  )}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
