import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"
import {
  shadowChunkyField,
  shadowChunkyFieldFocusVisible,
} from "@/styles/shadows"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-9 w-full min-w-0 rounded-lg bg-primary px-3 py-2 text-sm text-primary ring-1 ring-primary ring-inset transition-shadow duration-100 ease-linear outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-primary placeholder:text-placeholder disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        shadowChunkyField,
        "focus-visible:ring-2 focus-visible:ring-brand",
        shadowChunkyFieldFocusVisible,
        "aria-invalid:ring-error_subtle aria-invalid:focus-visible:ring-error",
        className
      )}
      {...props}
    />
  )
}

export { Input }
