import { Info, Plus } from "lucide-react"
import { formatPrice } from "@/lib/menu"
import { cn } from "@/lib/utils"
import type { AddOnGroup } from "@/types/menu.types"

/** Add-ons exactly as printed, including unlabelled price tiers. */
export function AddOnPanel({ group, className }: { group: AddOnGroup; className?: string }) {
  return (
    <aside
      aria-label={group.title}
      className={cn("rounded-2xl border border-dashed border-crust/70 bg-crust/[0.07] p-5 sm:p-6", className)}
    >
      <div className="mb-4 flex items-center gap-2">
        <span className="flex size-7 items-center justify-center rounded-full bg-crust text-charcoal">
          <Plus className="size-4" />
        </span>
        <h3 className="text-xl font-semibold">{group.title}</h3>
      </div>
      <ul className="divide-y divide-crust/30">
        {group.items.map((addOn) => (
          <li key={addOn.id} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-2.5">
            <div>
              <p className="font-medium">{addOn.name}</p>
              {addOn.detail && <p className="text-sm text-muted-foreground">({addOn.detail})</p>}
            </div>
            <p className="flex gap-3 font-heading font-semibold text-tomato tabular-nums">
              {addOn.prices.map((p, i) => (
                <span key={i} className="flex items-baseline gap-1">
                  {p.label && <span className="font-sans text-[0.65rem] font-medium tracking-wider text-muted-foreground">{p.label}</span>}
                  {formatPrice(p.amount)}
                </span>
              ))}
            </p>
          </li>
        ))}
      </ul>
      {group.clarification && (
        <p className="mt-3 flex items-start gap-1.5 text-xs text-muted-foreground">
          <Info className="mt-px size-3.5 shrink-0" />
          {group.clarification}
        </p>
      )}
    </aside>
  )
}
