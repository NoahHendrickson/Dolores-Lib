import type { ComponentType, ReactNode } from 'react'

import { cn } from '@/lib/utils'

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './tooltip/tooltip'

const utilityStyles = {
  secondary:
    'bg-primary text-fg-quaternary shadow-xs ring-1 ring-primary ring-inset hover:bg-primary_hover hover:text-fg-quaternary_hover disabled:shadow-xs',
  tertiary:
    'text-fg-quaternary hover:bg-primary_hover hover:text-fg-quaternary_hover',
} as const

type ButtonUtilityColor = keyof typeof utilityStyles

type ButtonUtilityProps = React.ComponentProps<'button'> & {
  icon?: ComponentType<{ className?: string; 'data-icon'?: true }> | ReactNode
  tooltip?: string
  tooltipPlacement?: 'top' | 'bottom' | 'left' | 'right'
  size?: 'xs' | 'sm'
  color?: ButtonUtilityColor
}

function ButtonUtility({
  className,
  icon: Icon,
  tooltip,
  tooltipPlacement = 'top',
  size = 'xs',
  color = 'secondary',
  disabled,
  type = 'button',
  ...props
}: ButtonUtilityProps) {
  const content = (
    <button
      type={type}
      aria-label={tooltip}
      disabled={disabled}
      className={cn(
        'group relative inline-flex h-max cursor-pointer items-center justify-center rounded-md p-1.5 outline-focus-ring transition duration-100 ease-linear focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
        utilityStyles[color],
        '*:data-icon:pointer-events-none *:data-icon:shrink-0 *:data-icon:text-current *:data-icon:transition-inherit-all',
        size === 'xs' ? '*:data-icon:size-4' : '*:data-icon:size-5',
        className
      )}
      {...props}
    >
      {typeof Icon === 'function' ? <Icon data-icon /> : Icon}
    </button>
  )

  if (!tooltip) {
    return content
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={content} />
        <TooltipContent side={tooltipPlacement}>{tooltip}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

export { ButtonUtility }
export type { ButtonUtilityProps }
