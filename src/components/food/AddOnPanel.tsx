import { Info, Plus } from "lucide-react"
import { formatPrice, sizeName } from "@/lib/menu"
import { cn } from "@/lib/utils"
import type { AddOnGroup } from "@/types/menu.types"

/** Add-ons exactly as printed, including unlabelled price tiers. */
export function AddOnPanel({ group, className, compact = false }: { group: AddOnGroup; className?: string; compact?: boolean }) {
  return (
    <aside
      aria-labelledby={`addon-${group.id}`}
      className={cn("rounded-card border-2 border-dashed border-gold/60 bg-gold/[0.08]", compact ? "p-4" : "p-5 sm:p-7", className)}
    >
      <div className="mb-3 flex items-center gap-2.5">
        <span className="flex size-8 items-center justify-center rounded-full bg-gold text-oven">
          <Plus className="size-4" aria-hidden />
        </span>
        <h3 id={`addon-${group.id}`} className={cn("font-semibold", compact ? "text-lg" : "text-h3")}>
          {group.title}
        </h3>
      </div>
      <ul className="divide-y divide-gold/30">
        {group.items.map((addOn) => (
          <li key={addOn.id} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-2.5">
            <div className="min-w-0">
              <p className="font-medium">{addOn.name}</p>
              {addOn.detail && <p className="text-sm text-espresso-soft">({addOn.detail})</p>}
            </div>
            <span className="leader hidden sm:block" aria-hidden />
            <p className="price ml-auto flex gap-3 font-display font-semibold text-tomato-deep">
              {addOn.prices.map((p, i) => (
                <span key={i} className="flex items-baseline gap-1">
                  {p.label && (
                    <span className="font-sans text-[0.65rem] font-semibold tracking-wider text-espresso-soft" aria-hidden>
                      {p.label}
                    </span>
                  )}
                  <span aria-hidden>{formatPrice(p.amount)}</span>
                  <span className="sr-only">
                    {p.label ? `${sizeName(p.label)}, ` : ""}
                    {p.amount} rupees
                  </span>
                </span>
              ))}
            </p>
          </li>
        ))}
      </ul>
      {group.clarification && (
        <p className="mt-3 flex items-start gap-1.5 text-xs text-espresso-soft">
          <Info className="mt-px size-3.5 shrink-0" aria-hidden />
          {group.clarification}
        </p>
      )}
    </aside>
  )
}
