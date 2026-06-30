import * as React from "react"

import { cn } from "@/lib/utils"
import { CaretDownIcon } from "@phosphor-icons/react"
import {
  shadowChunkyField,
  shadowChunkyFieldFocusVisible,
} from "@/styles/shadows"

type NativeSelectProps = Omit<React.ComponentProps<"select">, "size"> & {
  size?: "sm" | "default"
}

function NativeSelect({
  className,
  size = "default",
  ...props
}: NativeSelectProps) {
  return (
    <div
      className={cn(
        "group/native-select relative w-fit has-[select:disabled]:opacity-50",
        className
      )}
      data-slot="native-select-wrapper"
      data-size={size}
    >
      <select
        data-slot="native-select"
        data-size={size}
        className={cn(
          "h-9 w-full min-w-0 appearance-none rounded-xl bg-primary py-1 pr-8 pl-2.5 text-sm font-medium text-primary ring-1 ring-primary ring-inset transition-shadow duration-100 ease-linear outline-none select-none placeholder:text-placeholder disabled:pointer-events-none disabled:cursor-not-allowed aria-invalid:ring-error_subtle aria-invalid:focus-visible:ring-error data-[size=sm]:h-8",
          shadowChunkyField,
          "focus-visible:ring-2 focus-visible:ring-brand",
          shadowChunkyFieldFocusVisible,
          className
        )}
        {...props}
      />
      <CaretDownIcon
        className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-fg-quaternary select-none"
        aria-hidden="true"
        data-slot="native-select-icon"
      />
    </div>
  )
}

function NativeSelectOption({
  className,
  ...props
}: React.ComponentProps<"option">) {
  return (
    <option
      data-slot="native-select-option"
      className={cn("bg-primary text-primary", className)}
      {...props}
    />
  )
}

function NativeSelectOptGroup({
  className,
  ...props
}: React.ComponentProps<"optgroup">) {
  return (
    <optgroup
      data-slot="native-select-optgroup"
      className={cn("bg-primary text-primary", className)}
      {...props}
    />
  )
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption }
