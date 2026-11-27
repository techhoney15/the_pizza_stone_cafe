import {
  CakeSlice,
  Coffee,
  CupSoda,
  GlassWater,
  Hamburger,
  IceCreamCone,
  type LucideIcon,
  Pizza,
  Popcorn,
  Salad,
  Sandwich,
  Soup,
} from "lucide-react"
import type { CategoryIcon as CategoryIconName } from "@/types/menu.types"

const icons: Record<CategoryIconName, LucideIcon> = {
  pizza: Pizza,
  burger: Hamburger,
  sandwich: Sandwich,
  wrap: Soup,
  fries: Popcorn,
  salad: Salad,
  coffee: Coffee,
  "cold-coffee": CupSoda,
  mojito: GlassWater,
  shake: IceCreamCone,
  dessert: CakeSlice,
}

export function CategoryIcon({ name, className }: { name: CategoryIconName; className?: string }) {
  const Icon = icons[name]
  return <Icon className={className} aria-hidden />
}
