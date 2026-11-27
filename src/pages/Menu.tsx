import { useDeferredValue, useMemo, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Clock, Phone, SearchX } from "lucide-react"
import { useSearchParams } from "react-router"
import { AddOnPanel } from "@/components/food/AddOnPanel"
import { CategoryFilter, type CategoryFilterValue } from "@/components/food/CategoryFilter"
import { MenuCategory } from "@/components/food/MenuCategory"
import { MenuDetails } from "@/components/food/MenuDetails"
import { MenuGrid } from "@/components/food/MenuGrid"
import { MenuSearch } from "@/components/food/MenuSearch"
import { Button } from "@/components/ui/button"
import { categories, categoryById } from "@/data/categories"
import { images } from "@/data/images"
import { addOnGroups, itemsByCategory, menuItems } from "@/data/menu"
import { site } from "@/data/site"
import { searchItems } from "@/lib/menu"
import type { CategoryId, MenuItem } from "@/types/menu.types"

const isCategoryId = (v: string | null): v is CategoryId => v !== null && v in categoryById
const generalAddOns = addOnGroups.filter((g) => !g.categoryId)

const categoryCounts = Object.fromEntries([
  ["all", menuItems.length],
  ...categories.map((c) => [c.id, itemsByCategory(c.id).length]),
]) as Record<CategoryFilterValue, number>

export default function Menu() {
  const [params, setParams] = useSearchParams()
  const param = params.get("category")
  const active: CategoryFilterValue = isCategoryId(param) ? param : "all"

  const [query, setQuery] = useState("")
  const deferredQuery = useDeferredValue(query)
  const [selected, setSelected] = useState<MenuItem | null>(null)
  const toolbarRef = useRef<HTMLDivElement>(null)

  const isSearching = deferredQuery.trim().length > 0
  const results = useMemo(() => {
    const pool = active === "all" ? menuItems : itemsByCategory(active)
    return searchItems(pool, deferredQuery)
  }, [active, deferredQuery])

  const changeCategory = (value: CategoryFilterValue) => {
    setParams(value === "all" ? {} : { category: value }, { replace: true, preventScrollReset: true })
    const toolbar = toolbarRef.current
    if (toolbar && toolbar.getBoundingClientRect().top <= 80) {
      const top = toolbar.offsetTop - 64
      window.scrollTo({ top, behavior: "smooth" })
    }
  }

  const viewKey = isSearching ? "search" : active

  return (
    <>
      <section className="grain relative overflow-hidden bg-charcoal pt-32 pb-14 text-cream sm:pt-40 sm:pb-20">
        <img
          src={images["cafe-paneer-pizza"].src}
          alt=""
          className="absolute inset-0 size-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/70 to-charcoal" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-semibold tracking-[0.35em] text-crust uppercase"
          >
            {site.taglines[1]}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="mt-4 text-5xl font-semibold sm:text-7xl"
          >
            The Menu
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm text-cream/70"
          >
            <span>
              {menuItems.length} items · {categories.length} categories
            </span>
            <span className="flex items-center gap-2">
              <Clock className="size-4 text-crust" /> Every order takes {site.prepTime}
            </span>
            <a href={site.phoneHref} className="flex items-center gap-2 hover:text-crust">
              <Phone className="size-4 text-crust" /> {site.phone}
            </a>
          </motion.div>
        </div>
      </section>

      <div
        ref={toolbarRef}
        className="sticky top-[64px] z-30 border-b border-border/70 bg-cream/90 backdrop-blur-xl sm:top-[68px]"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:gap-5 lg:px-8">
          <MenuSearch value={query} onChange={setQuery} className="lg:w-80 lg:shrink-0" />
          <div className="min-w-0 flex-1">
            <CategoryFilter value={active} onChange={changeCategory} counts={categoryCounts} />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={viewKey}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {isSearching ? (
              <SearchResults
                query={deferredQuery}
                scope={active === "all" ? undefined : categoryById[active].name}
                results={results}
                onSelect={setSelected}
                onClear={() => setQuery("")}
              />
            ) : active === "all" ? (
              <div className="flex flex-col gap-16 sm:gap-20">
                {categories.map((c) => (
                  <MenuCategory key={c.id} category={c} items={itemsByCategory(c.id)} onSelect={setSelected} />
                ))}
                {generalAddOns.map((group) => (
                  <AddOnPanel key={group.id} group={group} />
                ))}
              </div>
            ) : (
              <MenuCategory category={categoryById[active]} items={itemsByCategory(active)} onSelect={setSelected} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <MenuDetails item={selected} onOpenChange={(open) => !open && setSelected(null)} />
    </>
  )
}

interface SearchResultsProps {
  query: string
  scope?: string
  results: MenuItem[]
  onSelect: (item: MenuItem) => void
  onClear: () => void
}

function SearchResults({ query, scope, results, onSelect, onClear }: SearchResultsProps) {
  if (results.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-3xl border border-dashed border-border bg-card px-6 py-16 text-center">
        <SearchX className="size-10 text-crust" />
        <h2 className="mt-4 text-2xl font-semibold">No matches for “{query.trim()}”</h2>
        <p className="mt-2 max-w-sm text-muted-foreground">
          {scope ? `Nothing in ${scope} matches that. ` : ""}Try a different name or topping.
        </p>
        <Button variant="outline" size="lg" className="mt-6 h-10 rounded-full px-5" onClick={onClear}>
          Clear search
        </Button>
      </div>
    )
  }

  return (
    <div>
      <p className="mb-6 text-muted-foreground" aria-live="polite">
        <span className="font-semibold text-charcoal">{results.length}</span> {results.length === 1 ? "result" : "results"} for “
        {query.trim()}”{scope && ` in ${scope}`}
      </p>
      <MenuGrid items={results} onSelect={onSelect} showCategory />
    </div>
  )
}
