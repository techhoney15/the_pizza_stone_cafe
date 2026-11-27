import { Camera } from "lucide-react"
import { Stamp } from "@/components/decor/Decor"
import { cn } from "@/lib/utils"

/** Stamp-style badge for real café photos. Render only when `image.origin === "cafe"`. */
export function RealPhotoBadge({ className }: { className?: string }) {
  return (
    <Stamp className={cn("bg-cream/95 text-basil shadow-warm-sm backdrop-blur", className)}>
      <Camera className="size-3" aria-hidden /> Real photo
    </Stamp>
  )
}
