import { useId, type ReactNode } from "react"
import { m } from "motion/react"
import { useReducedMotionSafe } from "@/hooks/useMotionPrefs"
import { cn } from "@/lib/utils"

/* Hand-drawn decorative SVGs. All are aria-hidden and use currentColor. */

interface DecorProps {
  className?: string
}

/** Wobbly hand-drawn divider line. */
export function Squiggle({ className }: DecorProps) {
  return (
    <svg viewBox="0 0 120 12" fill="none" className={cn("h-3 w-28", className)} aria-hidden>
      <path
        d="M2 7c6-6 10 4 16 0s10-6 16 0 10 4 16 0 10-6 16 0 10 4 16 0 10-6 16 0 10 4 16 0"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Wavy edge for the top (or, flipped, the bottom) of a section. Colour it with `text-*`. */
export function WaveEdge({ className, flip = false }: DecorProps & { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 48"
      preserveAspectRatio="none"
      className={cn("block h-6 w-full sm:h-10", flip && "rotate-180", className)}
      aria-hidden
    >
      <path
        fill="currentColor"
        d="M0 48V24c60-10 120-16 180-10s120 22 180 22 120-24 180-24 120 22 180 22 120-20 180-20 120 18 180 18 120-16 180-16 60 10 60 10v24z"
      />
    </svg>
  )
}

/** Scalloped, tile-like edge. */
export function ScallopEdge({ className, flip = false }: DecorProps & { flip?: boolean }) {
  return (
    <div
      aria-hidden
      className={cn(
        "h-4 w-full bg-[radial-gradient(circle_at_12px_0,transparent_11px,currentColor_12px)] bg-[length:24px_16px] bg-repeat-x",
        flip && "rotate-180",
        className,
      )}
    />
  )
}

const CIRCUMFERENCE = Math.round(2 * Math.PI * 46) - 2

/** Circular text badge that rotates slowly (static for reduced motion). Text is fitted to the circle. */
export function RotatingBadge({ className, text = "Wood-fired · Made fresh · Pizza Stone Café · " }: DecorProps & { text?: string }) {
  const id = useId()
  return (
    <div aria-hidden className={cn("relative size-28 sm:size-32", className)}>
      <svg viewBox="0 0 120 120" className="absolute inset-0 size-full animate-spin-slow">
        <defs>
          <path id={id} d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
        </defs>
        <text className="fill-current font-sans text-[10px] font-semibold uppercase">
          <textPath href={`#${id}`} textLength={CIRCUMFERENCE} lengthAdjust="spacingAndGlyphs">
            {text}
          </textPath>
        </text>
      </svg>
      <PizzaSlice className="absolute inset-0 m-auto size-10 text-gold" />
    </div>
  )
}

export function PizzaSlice({ className }: DecorProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M8 10c10-5 22-5 32 0L24 42z" />
      <path d="M8 10c10 4 22 4 32 0" />
      <circle cx="20" cy="18" r="2.5" />
      <circle cx="28" cy="24" r="2.5" />
      <circle cx="23" cy="30" r="2" />
    </svg>
  )
}

export function BasilLeaf({ className }: DecorProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M8 40C8 20 20 8 40 8c0 20-12 32-32 32z" />
      <path d="M8 40 30 18M18 30l-1-8M24 24l7 1" />
    </svg>
  )
}

export function ChiliDoodle({ className }: DecorProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M33 13c-6 2-9 8-11 15s-7 12-14 13c9 3 21-1 26-10 3-6 3-13-1-18z" />
      <path d="M33 13c0-3 2-5 5-6M33 13l4 2" />
    </svg>
  )
}

/** Hand-drawn arrow that draws itself in (pathLength). */
export function HandArrow({ className, delay = 0 }: DecorProps & { delay?: number }) {
  const reduced = useReducedMotionSafe()
  const draw = reduced
    ? {}
    : { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] as const } }
  return (
    <svg viewBox="0 0 120 60" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <m.path d="M4 10c18 30 52 40 96 30" {...draw} />
      <m.path d="M90 30l12 9-14 6" {...(reduced ? {} : { ...draw, transition: { ...draw.transition, delay: delay + 0.9, duration: 0.35 } })} />
    </svg>
  )
}

/** Rubber-stamp frame. Children supply the (unchanged) label text. */
export function Stamp({ className, children }: DecorProps & { children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex rotate-[-4deg] items-center gap-1 rounded-[6px] border-2 border-current px-2 py-0.5 font-sans text-[0.65rem] font-bold tracking-[0.14em] uppercase shadow-[inset_0_0_0_1px_currentColor]",
        className,
      )}
    >
      {children}
    </span>
  )
}
