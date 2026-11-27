import { useSyncExternalStore } from "react"
import { useReducedMotion } from "motion/react"
import { isLowPowerDevice } from "@/lib/device"

/** Subscribes to a CSS media query. Returns `false` where matchMedia is unavailable. */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      if (typeof window.matchMedia !== "function") return () => {}
      const mql = window.matchMedia(query)
      mql.addEventListener("change", onChange)
      return () => mql.removeEventListener("change", onChange)
    },
    () => typeof window.matchMedia === "function" && window.matchMedia(query).matches,
    () => false,
  )
}

/** True for a mouse/trackpad that can hover. Gate hover-only effects (tilt, magnet, cursor) on this. */
export const useCanHover = () => useMediaQuery("(hover: hover) and (pointer: fine)")

/** True for touch-first devices. */
export const useIsTouch = () => useMediaQuery("(pointer: coarse)")

/** True below the `md` breakpoint (768px). */
export const useIsSmallScreen = () => useMediaQuery("(max-width: 767.98px)")

const LITE = isLowPowerDevice()

/**
 * True when large or continuous motion should be avoided: the user prefers
 * reduced motion, or the device is low-power. Opacity fades are still fine.
 */
export function useReducedMotionSafe(): boolean {
  const prefersReduced = useReducedMotion()
  return prefersReduced === true || LITE
}
