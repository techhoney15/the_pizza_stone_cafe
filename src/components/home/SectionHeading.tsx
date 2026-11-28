import type { ReactNode } from "react"
import { Reveal } from "@/components/motion/Reveal"
import { Squiggle } from "@/components/decor/Decor"
import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: "left" | "center"
  tone?: "dark" | "light"
  /** Heading id, so the parent section can use aria-labelledby. */
  id?: string
  className?: string
  children?: ReactNode
}

/** Eyebrow label + editorial H2 (mixed roman/italic) + optional description and action. */
export function SectionHeading({ eyebrow, title, description, align = "left", tone = "dark", id, className, children }: SectionHeadingProps) {
  const light = tone === "light"
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-5",
        align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "flex flex-col items-center")}>
        <p className={cn("label flex items-center gap-3", light ? "text-gold" : "text-basil")}>
          <Squiggle className={cn("h-2.5 w-10", light ? "text-gold/70" : "text-tomato")} />
          {eyebrow}
        </p>
        <h2 id={id} className={cn("mt-4 text-h2 font-semibold [font-variation-settings:'SOFT'_50]", light ? "text-cream" : "text-oven")}>
          {title}
        </h2>
        {description && <p className={cn("measure mt-4 text-lg", light ? "text-cream/75" : "text-espresso-soft")}>{description}</p>}
      </div>
      {children}
    </Reveal>
  )
}
