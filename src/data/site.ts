/** Brand details exactly as printed on the menu card. */
export const site = {
  name: "The Pizza Stone Café",
  shortName: "Pizza Stone Café",
  taglines: ["Good Food • Good Coffee • Good Vibes", "Great Pizza • Good Vibes • Great Times"],
  phone: "9882633000",
  phoneHref: "tel:+919882633000",
  /** Printed on the menu as “It will take any order 15 to 20 mints”. */
  prepTime: "15 to 20 minutes",
  currency: "₹",
  /** From the café's Google Maps listing. */
  address: "Near DPS School New Nalagarh, Nalagarh, Himachal Pradesh 174101",
  hours: "Open daily · 11 AM – 10 PM",
  mapsUrl: "https://www.google.com/maps/place/The+Pizza+Stone+Cafe/@31.0396266,76.7024749,17z",
} as const

/**
 * Homepage showcase. The printed menu does not identify best-sellers, so this is
 * a curated selection of real menu items (led by those with real café photos) — replace
 * with actual best-sellers when known.
 */
export const featuredItemIds: string[] = [
  "pizza-paneer-tikka-pizza",
  "hot-coffee-cappuccino",
  "chocolava-brownie-brownie-with-ice-cream",
  "sandwich-sweet-corn-mushroom",
  "pizza-margherita-pizza",
  "sandwich-paneer-tikka-sandwich",
  "shakes-oreo",
  "mojito-spicy-lemon",
]
