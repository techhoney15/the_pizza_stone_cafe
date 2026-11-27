import type { MenuCategory } from "@/types/menu.types"

/** Display order of the digital menu. Names match the printed menu headings. */
export const categories: MenuCategory[] = [
  { id: "pizza", name: "Pizza", priceLabels: ["S", "M", "L"], image: "cafe-paneer-pizza", icon: "pizza" },
  { id: "burger", name: "Burger", image: "burger-veg", icon: "burger" },
  { id: "sandwich", name: "Sandwich", image: "cafe-sandwich-corn-mushroom", icon: "sandwich" },
  { id: "wrap", name: "Wrap", image: "wrap-veg", icon: "wrap" },
  { id: "snacks", name: "Snacks", image: "fries", icon: "fries" },
  { id: "salad", name: "Salad", image: "cafe-salad", icon: "salad" },
  { id: "hot-coffee", name: "Hot Coffee", image: "cafe-cappuccino-trio", icon: "coffee" },
  {
    id: "frappuccino",
    name: "Frappuccino",
    subtitle: "Cold Coffee",
    priceLabels: ["Regular", "With Ice Cream"],
    image: "frappe-coffee",
    icon: "cold-coffee",
  },
  { id: "mojito", name: "Mojito", image: "cafe-mojito-lineup", icon: "mojito" },
  { id: "shakes", name: "Shakes", image: "shake-oreo", icon: "shake" },
  { id: "chocolava-brownie", name: "Chocolava & Brownie", image: "cafe-brownie-ice-cream", icon: "dessert" },
]

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c])) as Record<
  MenuCategory["id"],
  MenuCategory
>
