"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"

import { cn } from "@/lib/utils"
import { CheckIcon } from "@phosphor-icons/react"
import {
  shadowChunkyCheckbox,
  shadowChunkyCheckboxSelectedChecked,
} from "@/styles/shadows"

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer relative flex size-4 shrink-0 cursor-pointer appearance-none items-center justify-center rounded bg-primary ring-1 ring-primary ring-inset outline-none transition-shadow duration-100 ease-linear group-has-disabled/field:opacity-50",
        shadowChunkyCheckbox,
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
        "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-tertiary",
        "data-checked:bg-brand-solid data-checked:ring-brand-solid",
        shadowChunkyCheckboxSelectedChecked,
        "aria-invalid:ring-error_subtle",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-fg-white transition-none [&>svg]:size-3"
      >
        <CheckIcon weight="bold" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
