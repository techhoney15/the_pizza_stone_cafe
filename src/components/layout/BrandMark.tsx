import { Link } from "react-router"
import { cn } from "@/lib/utils"

/** Wordmark styled after the printed menu header. */
interface BrandMarkProps {
  className?: string
  tone?: "dark" | "light"
  onClick?: () => void
}

export function BrandMark({ className, tone = "dark", onClick }: BrandMarkProps) {
  return (
    <Link to="/" onClick={onClick} aria-label="The Pizza Stone Café — home" className={cn("group flex flex-col leading-none", className)}>
      <span className={cn("text-[0.6rem] font-semibold tracking-[0.35em] uppercase", tone === "light" ? "text-crust" : "text-olive")}>
        The Pizza
      </span>
      <span
        className={cn(
          "font-heading text-xl font-semibold tracking-wide transition-colors sm:text-2xl",
          tone === "light" ? "text-cream group-hover:text-crust" : "text-charcoal group-hover:text-tomato",
        )}
      >
        Stone Café
      </span>
    </Link>
  )
}
