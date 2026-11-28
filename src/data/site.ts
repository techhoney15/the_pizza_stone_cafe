/** Brand details exactly as printed on the menu card. */
export const site = {
  name: "The Pizza Stone Café",
  shortName: "Pizza Stone Café",
  owner: "Nitin Sharma",
  taglines: ["Good Food • Good Coffee • Good Vibes", "Great Pizza • Good Vibes • Great Times"],
  phone: "9882633000",
  phoneHref: "tel:+919882633000",
  /** Printed on the menu as “It will take any order 15 to 20 mints”. */
  prepTime: "15 to 20 minutes",
  currency: "₹",
  /** From the café's Google Maps listing. */
  address: "Near DPS School New Nalagarh, Nalagarh, Himachal Pradesh 174101",
  addressParts: {
    street: "Near DPS School New Nalagarh",
    locality: "Nalagarh",
    region: "Himachal Pradesh",
    postalCode: "174101",
    country: "IN",
  },
  geo: { latitude: 31.0396266, longitude: 76.7024749 },
  hours: "Open daily · 10 AM – 10 PM",
  /** Same hours every day, 24h clock, in the café's timezone. */
  openingHours: { opens: "10:00", closes: "22:00", timeZone: "Asia/Kolkata" },
  mapsUrl: "https://www.google.com/maps/place/The+Pizza+Stone+Cafe/@31.0396266,76.7024749,17z",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=31.0396266,76.7024749",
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
