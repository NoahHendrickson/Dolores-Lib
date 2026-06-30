import { Switch as SwitchPrimitive } from "@base-ui/react/switch"

import { cn } from "@/lib/utils"

function Switch({
  className,
  size = "default",
  ...props
}: SwitchPrimitive.Root.Props & {
  size?: "sm" | "default"
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 cursor-pointer items-center rounded-full bg-tertiary ring-[0.5px] ring-secondary ring-inset outline-focus-ring transition duration-150 ease-linear group-has-disabled/field:opacity-50",
        "focus-visible:outline-2 focus-visible:outline-offset-2",
        "data-checked:bg-brand-solid data-checked:shadow-[inset_1px_1px_2px_0_rgba(255,255,255,0.25)] data-checked:ring-transparent",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        "data-[size=default]:h-5 data-[size=default]:w-9 data-[size=default]:p-0.5",
        "data-[size=sm]:h-4 data-[size=sm]:w-8",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block rounded-full bg-fg-white shadow-sm transition-transform duration-150 ease-in-out",
          "group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-4",
          "group-data-[size=default]/switch:data-checked:translate-x-4 group-data-[size=sm]/switch:data-checked:translate-x-4",
          "group-data-[size=default]/switch:data-unchecked:translate-x-0 group-data-[size=sm]/switch:data-unchecked:translate-x-0",
          "group-data-checked/switch:shadow-[0_1px_3px_rgba(0,0,0,0.1),0_1px_2px_-1px_rgba(0,0,0,0.1),inset_0_-1.5px_0_rgba(0,0,0,0.16)]"
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
