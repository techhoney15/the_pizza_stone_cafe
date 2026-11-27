import { Link } from "react-router"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function NotFound() {
  return (
    <section className="flex min-h-[70dvh] flex-col items-center justify-center px-4 pt-28 text-center">
      <p className="text-xs font-semibold tracking-[0.35em] text-basil uppercase">404</p>
      <h1 className="mt-3 text-5xl font-semibold">This page isn't on the menu</h1>
      <Link to="/menu" className={cn(buttonVariants({ size: "lg" }), "mt-8 h-12 rounded-full px-6 text-base")}>
        Explore Menu
      </Link>
    </section>
  )
}
