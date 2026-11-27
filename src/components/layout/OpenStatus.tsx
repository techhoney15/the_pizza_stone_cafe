import { useEffect, useState } from "react"
import { getOpenStatus } from "@/lib/hours"
import { cn } from "@/lib/utils"

/** Live "Open now / Closed" pill computed in Asia/Kolkata time; re-checks every minute. */
export function OpenStatus({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const [status, setStatus] = useState(() => getOpenStatus())

  useEffect(() => {
    const id = window.setInterval(() => setStatus(getOpenStatus()), 60_000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold",
        tone === "dark" ? "bg-cream/10 text-cream" : "bg-parchment text-espresso",
        className,
      )}
    >
      <span className="relative flex size-2.5" aria-hidden>
        {status.open && <span className="absolute inset-0 animate-ping rounded-full bg-basil/60 motion-reduce:hidden" />}
        <span className={cn("relative size-2.5 rounded-full", status.open ? "bg-[#4f9a46]" : "bg-tomato")} />
      </span>
      {status.label}
    </span>
  )
}
