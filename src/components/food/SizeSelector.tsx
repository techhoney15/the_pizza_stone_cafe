import { useId } from "react"
import { m } from "motion/react"
import { formatPrice, sizeName, spokenPrice } from "@/lib/menu"
import { SPRING } from "@/lib/motion"
import { cn } from "@/lib/utils"

/** A size option; `amount` is shown (and announced) when the option is a real price. */
export interface SizeOption {
  label?: string
  amount?: number
}

interface SizeSelectorProps {
  options: SizeOption[]
  value: number
  onChange: (index: number) => void
  /** Unique per instance so the sliding pill never jumps between selectors. */
  layoutId: string
  tone?: "light" | "dark"
  className?: string
}

/**
 * Segmented size control (S / M / L, Regular / With Ice Cream) with a sliding pill.
 * A real radio group: arrow keys move between options.
 */
export function SizeSelector({ options, value, onChange, layoutId, tone = "light", className }: SizeSelectorProps) {
  const name = useId()
  return (
    <div
      role="radiogroup"
      aria-label="Choose a size"
      className={cn(
        "inline-flex flex-wrap gap-1 rounded-full p-1",
        tone === "dark" ? "bg-cream/10" : "bg-parchment ring-1 ring-crust",
        className,
      )}
    >
      {options.map((p, i) => {
        const checked = i === value
        return (
          <label
            key={p.label ?? i}
            className={cn(
              "relative flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--focus-color)",
              checked ? (tone === "dark" ? "text-oven" : "text-cream") : tone === "dark" ? "text-cream/80" : "text-espresso",
            )}
          >
            <input
              type="radio"
              name={name}
              className="sr-only"
              checked={checked}
              onChange={() => onChange(i)}
              aria-label={p.amount === undefined ? sizeName(p.label ?? `Option ${i + 1}`) : spokenPrice({ label: p.label, amount: p.amount })}
            />
            {checked && (
              <m.span
                layoutId={layoutId}
                transition={SPRING.snappy}
                className={cn("absolute inset-0 rounded-full", tone === "dark" ? "bg-gold" : "bg-oven")}
                aria-hidden
              />
            )}
            <span className="relative" aria-hidden>
              {p.label ? sizeName(p.label) : `Option ${i + 1}`}
            </span>
            {p.amount !== undefined && (
              <span className="price relative font-display opacity-80" aria-hidden>
                {formatPrice(p.amount)}
              </span>
            )}
          </label>
        )
      })}
    </div>
  )
}
