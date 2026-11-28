import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

/** tailwind-merge taught about our custom theme tokens, so e.g. `text-h2` isn't mistaken for a colour. */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["hero", "h2", "h3", "label"],
      radius: ["tile", "card", "panel"],
      shadow: ["warm-sm", "warm-md", "warm-lg", "warm-xl", "glow"],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
