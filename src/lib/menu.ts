import { categoryById } from "@/data/categories"
import { menuItems } from "@/data/menu"
import { site } from "@/data/site"
import type { MenuItem, Price } from "@/types/menu.types"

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
