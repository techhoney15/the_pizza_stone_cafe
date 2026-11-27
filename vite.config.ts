import path from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, loadEnv, type Plugin } from "vite"
import { imagetools } from "vite-imagetools"

/** Responsive variants generated at build time (no runtime cost). */
const IMAGE_PRESETS: Record<string, string> = {
  // Square menu photos rendered at card size.
  picture: "400;800",
  // Large real café photos used in banners and editorial layouts.
  "wide-picture": "480;800;1200",
  // LCP hero image.
  "hero-picture": "640;960;1280;1920;2400",
}

/**
 * Emits robots.txt and sitemap.xml. Absolute URLs need the real domain, so the
 * sitemap is only generated when VITE_SITE_URL is set (see README).
 */
function seoFiles(siteUrl: string | undefined): Plugin {
  return {
    name: "pizza-stone-seo-files",
    apply: "build",
    generateBundle() {
      const lines = ["User-agent: *", "Allow: /"]
      if (siteUrl) {
        const base = siteUrl.replace(/\/$/, "")
        lines.push(`Sitemap: ${base}/sitemap.xml`)
        const urls = ["/", "/menu"]
          .map((p) => `  <url><loc>${base}${p}</loc><changefreq>weekly</changefreq></url>`)
          .join("\n")
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        })
      }
      this.emitFile({ type: "asset", fileName: "robots.txt", source: `${lines.join("\n")}\n` })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_")

  return {
    devtools: {
      // Remove this `apply` property to enable devtools for build as well
      apply: "serve",
    },
    plugins: [
      react(),
      tailwindcss(),
      imagetools({
        defaultDirectives: (url) => {
          const preset = Object.keys(IMAGE_PRESETS).find((key) => url.searchParams.has(key))
          if (!preset) return new URLSearchParams()
          return new URLSearchParams({
            w: IMAGE_PRESETS[preset],
            // AVIF measured 10–40% larger than WebP for these (already lossy) sources, so WebP + JPEG fallback.
            format: "webp;jpg",
            quality: "62",
            as: "picture",
          })
        },
      }),
      seoFiles(env.VITE_SITE_URL),
    ],
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "./src"),
      },
    },
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              { name: "react-vendor", test: /node_modules[\\/](react|react-dom|scheduler|react-router)[\\/]/ },
              { name: "motion", test: /node_modules[\\/](motion|motion-dom|motion-utils|framer-motion)[\\/]/ },
              { name: "ui-vendor", test: /node_modules[\\/](@base-ui|@floating-ui|tabbable)[\\/]/ },
            ],
          },
        },
      },
    },
  }
})
