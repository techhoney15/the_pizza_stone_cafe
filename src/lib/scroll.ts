import { safeSession } from "@/lib/device"

const KEY = "psc:scroll"

/** Saved scroll positions keyed by history entry (React Router `location.key`). */
export function readScrollPositions(): Record<string, number> {
  try {
    return JSON.parse(safeSession.get(KEY) ?? "{}") as Record<string, number>
  } catch {
    return {}
  }
}

/** Remembers the current scroll position for a history entry. Call from a throttled scroll handler. */
export function saveScrollPosition(locationKey: string): void {
  const positions = readScrollPositions()
  positions[locationKey] = window.scrollY
  safeSession.set(KEY, JSON.stringify(positions))
}
