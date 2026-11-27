import type { ReactNode } from "react"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: "left" | "center"
  tone?: "dark" | "light"
  className?: string
  children?: ReactNode
}

export function SectionHeading({ eyebrow, title, description, align = "left", tone = "dark", className, children }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "flex flex-col items-center")}>
        <p className={cn("text-xs font-semibold tracking-[0.35em] uppercase", tone === "light" ? "text-crust" : "text-olive")}>
          {eyebrow}
        </p>
        <h2 className={cn("mt-3 text-4xl leading-[1.05] font-semibold text-balance sm:text-5xl", tone === "light" ? "text-cream" : "text-charcoal")}>
          {title}
        </h2>
        {description && (
          <p className={cn("mt-4 text-lg", tone === "light" ? "text-cream/70" : "text-muted-foreground")}>{description}</p>
        )}
      </div>
      {children}
    </motion.div>
  )
}
