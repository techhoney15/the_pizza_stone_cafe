import { formatPrice, sizeName, spokenPrice } from "@/lib/menu"
import { cn } from "@/lib/utils"
import type { Price } from "@/types/menu.types"

interface PriceListProps {
  prices: Price[]
  size?: "sm" | "lg"
  /** "pill" = gold tag style used on cards. */
  variant?: "plain" | "pill"
  className?: string
}

/**
 * One price, or a labelled row of variant prices (S / M / L, Regular / With Ice Cream).
 * Values come straight from the menu data; screen readers hear "Small, 130 rupees".
 */
export function PriceList({ prices, size = "sm", variant = "plain", className }: PriceListProps) {
  const amountClass = cn(
    "price font-display font-semibold text-tomato-deep",
    size === "lg" ? "text-2xl" : "text-lg",
    variant === "pill" && "rounded-full bg-gold/20 px-2.5 py-0.5 text-espresso",
  )

  if (prices.length === 1 && !prices[0].label) {
    return (
      <p className={cn("leading-none", className)}>
        <span className={cn(amountClass, size === "lg" && "text-3xl")} aria-hidden>
          {formatPrice(prices[0].amount)}
        </span>
        <span className="sr-only">{spokenPrice(prices[0])}</span>
      </p>
    )
  }

  return (
    <dl className={cn("flex flex-wrap items-end gap-x-4 gap-y-2", className)}>
      {prices.map((p, i) => (
        <div key={p.label ?? i} className="flex flex-col gap-1 leading-tight">
          {p.label && (
            <dt className={cn("label text-espresso-soft", size === "sm" && "text-[0.65rem]")}>
              <span aria-hidden>{p.label}</span>
              <span className="sr-only">{sizeName(p.label)}</span>
            </dt>
          )}
          <dd className={amountClass}>
            <span aria-hidden>{formatPrice(p.amount)}</span>
            <span className="sr-only">{p.amount} rupees</span>
          </dd>
        </div>
      ))}
    </dl>
  )
}
