import { site } from "@/data/site"

export interface OpenStatus {
  open: boolean
  /** e.g. "Open now · until 10 PM" or "Closed · opens 11 AM". */
  label: string
}

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number)
  return h * 60 + m
}

const to12h = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number)
  const suffix = h >= 12 ? "PM" : "AM"
  const hour = h % 12 === 0 ? 12 : h % 12
  return m === 0 ? `${hour} ${suffix}` : `${hour}:${String(m).padStart(2, "0")} ${suffix}`
}

/** Minutes since midnight in the café's timezone, regardless of the visitor's timezone. */
export function minutesInCafeTime(date: Date): number {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: site.openingHours.timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date)
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0)
  return get("hour") * 60 + get("minute")
}

/** Open/closed right now, from the café's published daily hours. */
export function getOpenStatus(date: Date = new Date()): OpenStatus {
  const { opens, closes } = site.openingHours
  const now = minutesInCafeTime(date)
  const open = now >= toMinutes(opens) && now < toMinutes(closes)
  return open
    ? { open, label: `Open now · until ${to12h(closes)}` }
    : { open, label: `Closed · opens ${to12h(opens)}` }
}
