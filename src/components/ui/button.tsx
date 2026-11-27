import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { spawnRipple } from "@/lib/ripple"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  [
    "group/button relative isolate inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full font-semibold whitespace-nowrap select-none",
    "transition-[transform,background-color,color,box-shadow,border-color] duration-200 ease-brand outline-none",
    "active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1.1em]",
    "can-hover:[&_svg:last-child]:animate-wiggle",
  ],
  {
    variants: {
      variant: {
        primary: "bg-tomato-deep text-cream shadow-warm-md can-hover:bg-tomato-dark can-hover:shadow-glow",
        dark: "bg-oven text-cream shadow-warm-md can-hover:bg-espresso",
        light: "bg-cream text-oven shadow-warm-md can-hover:bg-gold",
        outline: "border border-espresso/25 bg-transparent text-espresso can-hover:border-espresso/50 can-hover:bg-parchment",
        "outline-light": "border border-cream/40 bg-cream/5 text-cream can-hover:bg-cream can-hover:text-oven",
        ghost: "text-espresso can-hover:bg-parchment",
        link: "rounded-none px-0 text-tomato-deep underline-offset-4 can-hover:underline",
      },
      size: {
        sm: "h-10 px-4 text-sm pointer-coarse:h-11",
        md: "h-11 px-5 text-sm",
        lg: "h-14 px-7 text-base",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
)

function Button({
  className,
  variant,
  size,
  onPointerDown,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      onPointerDown={(e) => {
        spawnRipple(e)
        onPointerDown?.(e)
      }}
      {...props}
    />
  )
}

export { Button, buttonVariants }
