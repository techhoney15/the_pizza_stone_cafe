import { useState } from "react"
import { MenuDetails } from "@/components/food/MenuDetails"
import { CallToAction } from "@/components/home/CallToAction"
import { CategoryPreview } from "@/components/home/CategoryPreview"
import { FeaturedItems } from "@/components/home/FeaturedItems"
import { Hero } from "@/components/home/Hero"
import { Intro } from "@/components/home/Intro"
import { PizzaBoard } from "@/components/home/PizzaBoard"
import { TaglineMarquee } from "@/components/home/TaglineMarquee"
import type { MenuItem } from "@/types/menu.types"

export default function Home() {
  const [selected, setSelected] = useState<MenuItem | null>(null)

  return (
    <>
      <Hero />
      <TaglineMarquee />
      <Intro />
      <FeaturedItems onSelect={setSelected} />
      <CategoryPreview />
      <PizzaBoard onSelect={setSelected} />
      <CallToAction />
      <MenuDetails item={selected} onOpenChange={(open) => !open && setSelected(null)} />
    </>
  )
}
