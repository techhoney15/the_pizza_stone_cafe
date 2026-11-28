/** Route chunk loaders, shared by React.lazy and hover/idle prefetching. */
export const loadHome = () => import("@/pages/Home")
export const loadMenu = () => import("@/pages/Menu")
export const loadNotFound = () => import("@/pages/NotFound")

/** Warm the /menu chunk ahead of navigation (hover, focus or idle). Errors are ignored. */
export function prefetchMenu(): void {
  loadMenu().catch(() => undefined)
}

/** Primary page links shown in the header (the "Visit" anchor is added there). */
export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
] as const
