import { useEffect, useState } from "react"
import { MenuDetails } from "@/components/food/MenuDetails"
import { CallToAction } from "@/components/home/CallToAction"
import { CategoryPreview } from "@/components/home/CategoryPreview"
import { FeaturedItems } from "@/components/home/FeaturedItems"
import { Hero } from "@/components/home/Hero"
import { Intro } from "@/components/home/Intro"
import { PizzaBoard } from "@/components/home/PizzaBoard"
import { TaglineMarquee } from "@/components/home/TaglineMarquee"
import { prefetchMenu } from "@/lib/routes"
import type { MenuItem } from "@/types/menu.types"

export default function Home() {
  const [selected, setSelected] = useState<MenuItem | null>(null)

  // Warm the /menu chunk once the browser is idle.
  useEffect(() => {
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(prefetchMenu, { timeout: 4000 })
      return () => window.cancelIdleCallback(id)
    }
    const id = setTimeout(prefetchMenu, 2500)
    return () => clearTimeout(id)
  }, [])

  return (
    <>
      <Hero />
      <TaglineMarquee />
      <Intro />
      <FeaturedItems onSelect={setSelected} />
      <PizzaBoard onSelect={setSelected} />
      <CategoryPreview />
      <CallToAction />
      <MenuDetails item={selected} onOpenChange={(open) => !open && setSelected(null)} />
    </>
  )
}
