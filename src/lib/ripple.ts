import type { PointerEvent } from "react"

/**
 * Spawns a short ink ripple at the pointer inside an element that is
 * `relative overflow-hidden`. Skipped for reduced motion.
 */
export function spawnRipple(event: PointerEvent<HTMLElement>): void {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
  const host = event.currentTarget
  const rect = host.getBoundingClientRect()
  const size = Math.max(rect.width, rect.height)
  const ripple = document.createElement("span")
  ripple.className = "ripple"
  ripple.setAttribute("aria-hidden", "true")
  ripple.style.width = ripple.style.height = `${size}px`
  ripple.style.left = `${event.clientX - rect.left - size / 2}px`
  ripple.style.top = `${event.clientY - rect.top - size / 2}px`
  host.appendChild(ripple)
  ripple.addEventListener("animationend", () => ripple.remove(), { once: true })
}
