import { cn } from "@/lib/utils"
import type { Diet } from "@/types/menu.types"

/** Standard Indian veg / non-veg mark. Renders nothing when the menu does not specify it. */
export function DietMark({ diet, className }: { diet?: Diet; className?: string }) {
  if (!diet) return null
  const isVeg = diet === "veg"
  return (
    <span
      role="img"
      aria-label={isVeg ? "Vegetarian" : "Non-vegetarian"}
      title={isVeg ? "Vegetarian" : "Non-vegetarian"}
      className={cn(
        "inline-flex size-4 shrink-0 items-center justify-center rounded-[3px] border-[1.5px] bg-white",
        isVeg ? "border-green-700" : "border-red-800",
        className,
      )}
    >
      <span className={cn("size-2 rounded-full", isVeg ? "bg-green-700" : "bg-red-800")} />
    </span>
  )
}
