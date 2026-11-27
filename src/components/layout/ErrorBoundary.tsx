import { Component, type ErrorInfo, type ReactNode } from "react"
import { RotateCcw } from "lucide-react"
import { PizzaSlice } from "@/components/decor/Decor"
import { buttonVariants } from "@/components/ui/button"
import { site } from "@/data/site"
import { cn } from "@/lib/utils"

interface Props {
  children: ReactNode
}
interface State {
  error: Error | null
}

/**
 * Route-level error boundary. Keyed by pathname in the layout, so navigating
 * away resets it. Shows a friendly fallback instead of a blank screen.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Page crashed:", error, info.componentStack)
  }

  render() {
    if (!this.state.error) return this.props.children
    return (
      <section role="alert" className="shell flex min-h-[70svh] flex-col items-center justify-center pt-28 pb-16 text-center">
        <PizzaSlice className="size-14 text-tomato-deep" />
        <h1 className="mt-6 text-h2 font-semibold">Something went wrong in the kitchen</h1>
        <p className="mt-4 max-w-md text-espresso-soft">
          This page hit a snag. Try again — or call us on{" "}
          <a href={site.phoneHref} className="font-semibold text-tomato-deep underline underline-offset-4">
            {site.phone}
          </a>{" "}
          and we'll take your order.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => window.location.reload()} className={cn(buttonVariants({ size: "lg" }))}>
            <RotateCcw aria-hidden /> Try again
          </button>
          <a href="/menu" className={cn(buttonVariants({ variant: "outline", size: "lg" }))}>
            Open the menu
          </a>
        </div>
      </section>
    )
  }
}
