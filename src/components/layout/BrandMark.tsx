import { Link } from "react-router"
import { PizzaSlice } from "@/components/decor/Decor"
import { cn } from "@/lib/utils"

interface BrandMarkProps {
  className?: string
  tone?: "dark" | "light"
  /** Compact = smaller type for the scrolled header. */
  compact?: boolean
  /** Show only the pizza-slice mark below the `sm` breakpoint (tight mobile header). */
  collapse?: boolean
  onClick?: () => void
}

/** Wordmark styled after the printed menu header. */
export function BrandMark({ className, tone = "dark", compact = false, collapse = false, onClick }: BrandMarkProps) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="The Pizza Stone Café — home"
      className={cn("group flex min-h-11 min-w-11 items-center gap-2.5 rounded-tile leading-none", className)}
    >
      <PizzaSlice
        className={cn(
          "shrink-0 transition-all duration-300 ease-brand group-hover:-rotate-12",
          compact ? "size-7" : "size-8",
          tone === "light" ? "text-gold" : "text-tomato-deep",
        )}
      />
      <span className={cn("flex-col", collapse ? "hidden sm:flex" : "flex")}>
        <span className={cn("label text-[0.58rem]", tone === "light" ? "text-gold" : "text-basil")}>The Pizza</span>
        <span
          className={cn(
            "font-display font-semibold tracking-tight transition-[font-size,color] duration-300 ease-brand [font-variation-settings:'SOFT'_100]",
            compact ? "text-xl" : "text-[1.4rem] sm:text-2xl",
            tone === "light" ? "text-cream group-hover:text-gold" : "text-oven group-hover:text-tomato-deep",
          )}
        >
          Stone Café
        </span>
      </span>
    </Link>
  )
}
