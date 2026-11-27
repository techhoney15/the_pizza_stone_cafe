import type { ImageKey } from "@/data/images"

export type CategoryId =
  | "pizza"
  | "burger"
  | "sandwich"
  | "wrap"
  | "snacks"
  | "salad"
  | "hot-coffee"
  | "frappuccino"
  | "mojito"
  | "shakes"
  | "chocolava-brownie"

/**
 * Veg / non-veg marking. The supplied menu does not print these marks, so
 * items leave `diet` undefined and the UI only renders a marker when set.
 */
export type Diet = "veg" | "non-veg"

/** A single price point. `label` is omitted when the item has one price. */
export interface Price {
  label?: string
  amount: number
}

export interface MenuItem {
  id: string
  /** Exact name as printed on the menu. */
  name: string
  categoryId: CategoryId
  /** Portion/size note printed next to the name, e.g. "10pc" or "30ml". */
  portion?: string
  /** Toppings/ingredients exactly as listed on the menu (pizzas only). */
  ingredients?: string[]
  prices: Price[]
  diet?: Diet
  image: ImageKey
  /** Things that are unclear on the printed menu. */
  clarification?: string
}

export type CategoryIcon =
  | "pizza"
  | "burger"
  | "sandwich"
  | "wrap"
  | "fries"
  | "salad"
  | "coffee"
  | "cold-coffee"
  | "mojito"
  | "shake"
  | "dessert"

export interface MenuCategory {
  id: CategoryId
  /** Category heading as printed on the menu. */
  name: string
  /** Sub-heading printed beside the category name, if any. */
  subtitle?: string
  /** Price column labels when items have multiple prices, e.g. S / M / L. */
  priceLabels?: string[]
  image: ImageKey
  icon: CategoryIcon
}

export interface AddOn {
  id: string
  name: string
  /** Detail printed in brackets beside the add-on name. */
  detail?: string
  prices: Price[]
}

export interface AddOnGroup {
  id: string
  title: string
  /** Category the add-ons are printed with. Omitted when the menu does not tie them to one. */
  categoryId?: CategoryId
  items: AddOn[]
  clarification?: string
}
