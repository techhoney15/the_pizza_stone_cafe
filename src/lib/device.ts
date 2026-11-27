/**
 * Device capability detection used to scale back expensive effects
 * (grain, blur, parallax, tilt, custom cursor) on low-power devices.
 */

interface NavigatorCapabilities {
  hardwareConcurrency?: number
  deviceMemory?: number
  connection?: { saveData?: boolean }
}

const media = (query: string) => typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia(query).matches

/** True on devices that should get the "lite" experience. Safe on the server and in tests. */
export function isLowPowerDevice(): boolean {
  if (typeof navigator === "undefined") return false
  const nav = navigator as Navigator & NavigatorCapabilities
  const fewCores = typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 4
  const lowMemory = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4
  const saveData = nav.connection?.saveData === true
  return fewCores || lowMemory || saveData || media("(prefers-reduced-data: reduce)")
}

/** Marks <html data-lite> before first render so CSS can disable heavy effects immediately. */
export function applyDeviceClass(): void {
  if (typeof document === "undefined") return
  if (isLowPowerDevice()) document.documentElement.setAttribute("data-lite", "")
}

/** Wrapper so storage access never throws (Safari private mode, disabled storage). */
export const safeSession = {
  get(key: string): string | null {
    try {
      return window.sessionStorage.getItem(key)
    } catch {
      return null
    }
  },
  set(key: string, value: string): void {
    try {
      window.sessionStorage.setItem(key, value)
    } catch {
      /* storage unavailable — ignore */
    }
  },
}
