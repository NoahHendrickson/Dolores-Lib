import * as React from "react"

import { cn } from "@/lib/utils"
import {
  shadowChunkyField,
  shadowChunkyFieldFocusVisible,
} from "@/styles/shadows"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full scroll-py-3 rounded-xl bg-primary px-3 py-2 text-sm text-primary ring-1 ring-primary ring-inset transition-shadow duration-100 ease-linear outline-none placeholder:text-placeholder disabled:cursor-not-allowed disabled:opacity-50",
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

export { Textarea }
