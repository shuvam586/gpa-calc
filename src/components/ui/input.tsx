import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "figure placeholder:text-muted-foreground border-input flex h-11 w-full min-w-0 border bg-card/60 px-3 text-base transition-[border-color,box-shadow] duration-150 outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "hover:border-foreground/70 focus-visible:border-foreground focus-visible:shadow-[inset_0_0_0_0.5px_var(--foreground)] focus-visible:outline-none",
        "aria-invalid:border-destructive aria-invalid:shadow-[inset_0_0_0_0.5px_var(--destructive)]",
        className
      )}
      {...props}
    />
  )
}

export { Input }
