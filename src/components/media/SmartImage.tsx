import { useEffect, useRef, useState, type CSSProperties } from "react"
import { ImageOff } from "lucide-react"
import type { ImageAsset } from "@/data/images"
import { cn } from "@/lib/utils"

const MIME: Record<string, string> = {
  avif: "image/avif",
  webp: "image/webp",
  jpeg: "image/jpeg",
  jpg: "image/jpeg",
  png: "image/png",
}
const ORDER = ["avif", "webp", "jpeg", "jpg", "png"]

interface SmartImageProps {
  asset: ImageAsset
  /** Pass "" for decorative images. */
  alt: string
  /** Matches the rendered width, e.g. "(min-width: 1024px) 25vw, 100vw". */
  sizes: string
  /** The LCP image: eager, high fetch priority, no fade. */
  priority?: boolean
  className?: string
  imgClassName?: string
  style?: CSSProperties
}

/**
 * Responsive `<picture>` with WebP sources and a JPEG fallback (AVIF supported if added).
 * Paints the dominant colour while loading, fades in on load, and shows a
 * tidy placeholder instead of a broken image if loading fails.
 * Stock photos get a subtle warm grade; real café photos are never altered.
 */
export function SmartImage({ asset, alt, sizes, priority = false, className, imgClassName, style }: SmartImageProps) {
  const imgRef = useRef<HTMLImageElement>(null)
  const [state, setState] = useState<"loading" | "loaded" | "error">(priority ? "loaded" : "loading")
  const { picture } = asset

  useEffect(() => {
    const img = imgRef.current
    if (img?.complete && img.naturalWidth > 0) setState("loaded")
  }, [])

  const sources = Object.entries(picture.sources).sort(([a], [b]) => ORDER.indexOf(a) - ORDER.indexOf(b))

  return (
    <span
      className={cn("relative block overflow-hidden", className)}
      style={{ backgroundColor: asset.tone, ...style }}
      data-origin={asset.origin}
    >
      {state === "error" ? (
        <span role="img" aria-label={alt || undefined} className="absolute inset-0 flex items-center justify-center bg-parchment text-espresso-soft">
          <ImageOff className="size-8 opacity-60" aria-hidden />
        </span>
      ) : (
        <picture>
          {sources.map(([format, srcset]) => (
            <source key={format} type={MIME[format]} srcSet={srcset} sizes={sizes} />
          ))}
          <img
            ref={imgRef}
            src={picture.img.src}
            width={picture.img.w}
            height={picture.img.h}
            alt={alt}
            sizes={sizes}
            loading={priority ? "eager" : "lazy"}
            decoding={priority ? "sync" : "async"}
            fetchPriority={priority ? "high" : "auto"}
            onLoad={() => setState("loaded")}
            onError={() => setState("error")}
            className={cn(
              "block size-full object-cover transition-opacity duration-500 ease-brand",
              state === "loaded" ? "opacity-100" : "opacity-0",
              asset.origin === "stock" && "stock-grade",
              imgClassName,
            )}
          />
        </picture>
      )}
    </span>
  )
}
