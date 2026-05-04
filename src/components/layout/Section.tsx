import * as React from "react"
import { cn } from "@/lib/utils"

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  variant?: "default" | "dark" | "light" | "stripes";
  container?: boolean;
}

const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ className, variant = "default", container = true, children, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn(
          "py-20 md:py-28",
          {
            "bg-[var(--background)]": variant === "default",
            "bg-[var(--color-dark)] text-white": variant === "dark",
            "bg-[var(--color-light)]": variant === "light",
            "bg-gradient-to-b from-[var(--background)] to-[var(--color-light)]": variant === "stripes", // simplified for stripes
          },
          className
        )}
        {...props}
      >
        {container ? (
          <div className="container mx-auto px-4 md:px-8 max-w-7xl">
            {children}
          </div>
        ) : (
          children
        )}
      </section>
    )
  }
)
Section.displayName = "Section"

export { Section }
