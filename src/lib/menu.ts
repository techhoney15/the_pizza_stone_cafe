import { categoryById } from "@/data/categories"
import { menuItems } from "@/data/menu"
import { site } from "@/data/site"
import type { CategoryId, MenuItem, Price } from "@/types/menu.types"

export const formatPrice = (amount: number) => `${site.currency}${amount}`

/** Lowest price, used for "from ₹x" labels on multi-price items. */
export const startingPrice = (prices: Price[]) => Math.min(...prices.map((p) => p.amount))

const itemById = new Map(menuItems.map((item) => [item.id, item]))

export const getItem = (id: string) => itemById.get(id)

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()

const haystack = (item: MenuItem) =>
  normalize([item.name, item.portion, categoryById[item.categoryId].name, ...(item.ingredients ?? [])].join(" "))

/** Matches every word of the query against name, category and listed ingredients. */
export const searchItems = (items: MenuItem[], query: string) => {
  const terms = normalize(query).split(" ").filter(Boolean)
  if (terms.length === 0) return items
  return items.filter((item) => {
    const text = haystack(item)
    return terms.every((t) => text.includes(t))
  })
}

const SIZE_NAMES: Record<string, string> = { S: "Small", M: "Medium", L: "Large" }

/** Full size name for screen readers ("S" → "Small"); other labels pass through. */
export const sizeName = (label: string) => SIZE_NAMES[label] ?? label

/** Screen-reader friendly price, e.g. "Small, 130 rupees". Uses the amount exactly as listed. */
export const spokenPrice = (price: Price) =>
  `${price.label ? `${sizeName(price.label)}, ` : ""}${price.amount} rupees`

/** Only allow category ids we know about; anything else means "all". */
export const parseCategoryParam = (value: string | null): CategoryId | "all" =>
  value !== null && Object.hasOwn(categoryById, value) ? (value as CategoryId) : "all"
