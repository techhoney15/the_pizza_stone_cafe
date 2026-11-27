import { formatPrice } from "@/lib/menu"
import { cn } from "@/lib/utils"
import type { Price } from "@/types/menu.types"

interface PriceListProps {
  prices: Price[]
  size?: "sm" | "lg"
  className?: string
}

/** Renders one price, or a labelled row of variant prices (e.g. S / M / L). */
export function PriceList({ prices, size = "sm", className }: PriceListProps) {
  const hasLabels = prices.some((p) => p.label)

  if (prices.length === 1 && !hasLabels) {
    return (
      <span className={cn("font-display font-semibold text-tomato-deep tabular-nums", size === "lg" ? "text-3xl" : "text-xl", className)}>
        {formatPrice(prices[0].amount)}
      </span>
    )
  }

  return (
    <dl className={cn("flex flex-wrap items-end gap-x-4 gap-y-1", className)}>
      {prices.map((p, i) => (
        <div key={p.label ?? i} className="flex flex-col leading-tight">
          {p.label && (
            <dt className={cn("font-medium tracking-wider text-muted-foreground uppercase", size === "lg" ? "text-xs" : "text-[0.65rem]")}>
              {p.label}
            </dt>
          )}
          <dd className={cn("font-display font-semibold text-tomato-deep tabular-nums", size === "lg" ? "text-2xl" : "text-lg")}>
            {formatPrice(p.amount)}
          </dd>
        </div>
      ))}
    </dl>
  )
}
