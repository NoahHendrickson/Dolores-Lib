import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { tabsSelectedShadow } from "@/styles/shadows"

type TabsListType =
  | "button-brand"
  | "button-gray"
  | "button-border"
  | "button-minimal"
  | "line"

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      className={cn(
        "group/tabs flex w-full flex-col gap-2",
        className
      )}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  "group/tabs-list inline-flex w-fit items-center justify-center text-tertiary group-data-[orientation=horizontal]/tabs:h-fit group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col",
  {
    variants: {
      type: {
        "button-brand": "gap-1",
        "button-gray": "gap-1",
        "button-border":
          "gap-1 rounded-[10px] bg-secondary_alt p-1 ring-1 ring-secondary ring-inset",
        "button-minimal":
          "gap-0.5 rounded-lg bg-secondary_alt ring-1 ring-inset ring-secondary",
        line: "gap-1 rounded-none bg-transparent p-0 ring-0",
      },
    },
    defaultVariants: {
      type: "line",
    },
  }
)

function resolveTabsListType(
  type?: TabsListType,
  variant?: "default" | "line"
): TabsListType {
  if (type) {
    return type
  }

  if (variant === "line") {
    return "line"
  }

  if (variant === "default") {
    return "button-border"
  }

  return "line"
}

function TabsList({
  className,
  type,
  variant,
  ...props
}: TabsPrimitive.List.Props &
  VariantProps<typeof tabsListVariants> & {
    type?: TabsListType
    /** @deprecated Use `type` instead. */
    variant?: "default" | "line"
  }) {
  const resolvedType = resolveTabsListType(type, variant)

  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-type={resolvedType}
      data-variant={resolvedType === "line" ? "line" : "default"}
      className={cn(tabsListVariants({ type: resolvedType }), className)}
      {...props}
    />
  )
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "relative inline-flex h-max flex-1 items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-semibold whitespace-nowrap text-tertiary outline-focus-ring transition-shadow duration-100 ease-linear group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start focus-visible:outline-2 focus-visible:-outline-offset-2 disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg]:text-fg-quaternary",
        "group-data-[type=button-brand]/tabs-list:hover:bg-brand-primary_alt group-data-[type=button-brand]/tabs-list:hover:text-brand-secondary group-data-[type=button-brand]/tabs-list:hover:[&_svg]:text-fg-brand-secondary_hover",
        "group-data-[type=button-brand]/tabs-list:data-active:bg-brand-primary_alt group-data-[type=button-brand]/tabs-list:data-active:text-brand-secondary group-data-[type=button-brand]/tabs-list:data-active:[&_svg]:text-fg-brand-secondary_hover",
        "group-data-[type=button-gray]/tabs-list:hover:bg-primary_hover group-data-[type=button-gray]/tabs-list:hover:text-secondary group-data-[type=button-gray]/tabs-list:hover:[&_svg]:text-fg-secondary_hover",
        "group-data-[type=button-gray]/tabs-list:data-active:bg-primary_hover group-data-[type=button-gray]/tabs-list:data-active:text-secondary group-data-[type=button-gray]/tabs-list:data-active:[&_svg]:text-fg-secondary_hover",
        "group-data-[type=button-border]/tabs-list:hover:bg-primary_alt group-data-[type=button-border]/tabs-list:hover:text-secondary group-data-[type=button-border]/tabs-list:hover:shadow-sm group-data-[type=button-border]/tabs-list:hover:[&_svg]:text-fg-secondary_hover",
        "group-data-[type=button-border]/tabs-list:data-active:bg-primary_alt group-data-[type=button-border]/tabs-list:data-active:text-secondary group-data-[type=button-border]/tabs-list:data-active:shadow-sm group-data-[type=button-border]/tabs-list:data-active:[&_svg]:text-fg-secondary_hover",
        "group-data-[type=button-minimal]/tabs-list:hover:bg-primary_alt group-data-[type=button-minimal]/tabs-list:hover:text-secondary group-data-[type=button-minimal]/tabs-list:hover:shadow-xs group-data-[type=button-minimal]/tabs-list:hover:ring-1 group-data-[type=button-minimal]/tabs-list:hover:ring-primary group-data-[type=button-minimal]/tabs-list:hover:ring-inset group-data-[type=button-minimal]/tabs-list:hover:[&_svg]:text-fg-secondary_hover",
        "group-data-[type=button-minimal]/tabs-list:data-active:bg-primary_alt group-data-[type=button-minimal]/tabs-list:data-active:text-secondary group-data-[type=button-minimal]/tabs-list:data-active:shadow-xs group-data-[type=button-minimal]/tabs-list:data-active:ring-1 group-data-[type=button-minimal]/tabs-list:data-active:ring-primary group-data-[type=button-minimal]/tabs-list:data-active:ring-inset group-data-[type=button-minimal]/tabs-list:data-active:[&_svg]:text-fg-secondary_hover",
        "group-data-[type=button-minimal]/tabs-list:data-active:shadow-none",
        tabsSelectedShadow,
        "group-data-[type=button-minimal]/tabs-list:data-active:*:-translate-y-[2px]",
        "group-data-[type=line]/tabs-list:rounded-none group-data-[type=line]/tabs-list:border-b-2 group-data-[type=line]/tabs-list:border-transparent group-data-[type=line]/tabs-list:bg-transparent group-data-[type=line]/tabs-list:px-0.5 group-data-[type=line]/tabs-list:pb-2.5 group-data-[type=line]/tabs-list:pt-0 group-data-[type=line]/tabs-list:shadow-none group-data-[type=line]/tabs-list:ring-0",
        "group-data-[type=line]/tabs-list:hover:text-brand-secondary group-data-[type=line]/tabs-list:hover:[&_svg]:text-fg-brand-secondary_hover",
        "group-data-[type=line]/tabs-list:data-active:border-fg-brand-primary_alt group-data-[type=line]/tabs-list:data-active:text-brand-secondary group-data-[type=line]/tabs-list:data-active:[&_svg]:text-fg-brand-secondary_hover group-data-[type=line]/tabs-list:data-active:*:translate-y-0",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn("w-full flex-1 text-sm outline-none", className)}
      {...props}
    />
  )
}

export {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  tabsListVariants,
  type TabsListType,
}
