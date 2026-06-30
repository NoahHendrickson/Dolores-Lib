import * as React from 'react'
import { Button as ButtonPrimitive } from '@base-ui/react/button'
import type { VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

import { buttonVariants } from './button-variants'

type IconComponent = React.ComponentType<{ className?: string; 'data-icon'?: string }>

type IconElementProps = {
  className?: string
  'aria-hidden'?: boolean | string
  'data-icon'?: 'leading' | 'trailing'
}

function isIconElement(
  child: React.ReactNode
): child is React.ReactElement<IconElementProps> {
  if (!React.isValidElement<IconElementProps>(child)) {
    return false
  }

  if (child.type === 'svg') {
    return true
  }

  if (child.props['aria-hidden'] === true || child.props['aria-hidden'] === 'true') {
    return true
  }

  return false
}

function isIconComponent(value: unknown): value is IconComponent {
  return typeof value === 'function'
}

function wrapButtonChildren(
  children: React.ReactNode,
  isLink: boolean
): React.ReactNode {
  if (children == null) {
    return null
  }

  if (typeof children === 'string' || typeof children === 'number') {
    return (
      <span
        data-text
        className={cn('transition-inherit-all', !isLink && 'px-0.5')}
      >
        {children}
      </span>
    )
  }

  let iconIndex = 0

  return React.Children.map(children, (child) => {
    if (typeof child === 'string' || typeof child === 'number') {
      return (
        <span
          data-text
          className={cn('transition-inherit-all', !isLink && 'px-0.5')}
        >
          {child}
        </span>
      )
    }

    if (isIconElement(child)) {
      iconIndex += 1
      return React.cloneElement(child, {
        'data-icon': iconIndex === 1 ? 'leading' : 'trailing',
        className: cn(
          'pointer-events-none size-5 shrink-0 transition-inherit-all',
          child.props.className
        ),
      })
    }

    return child
  })
}

function ButtonSpinner({
  showTextWhileLoading,
}: {
  showTextWhileLoading?: boolean
}) {
  return (
    <svg
      fill="none"
      data-icon="loading"
      viewBox="0 0 20 20"
      className={cn(
        'pointer-events-none size-5 shrink-0 transition-inherit-all',
        !showTextWhileLoading &&
          'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'
      )}
    >
      <circle
        className="stroke-current opacity-30"
        cx="10"
        cy="10"
        r="8"
        fill="none"
        strokeWidth="2"
      />
      <circle
        className="origin-center animate-spin stroke-current"
        cx="10"
        cy="10"
        r="8"
        fill="none"
        strokeWidth="2"
        strokeDasharray="12.5 50"
        strokeLinecap="round"
      />
    </svg>
  )
}

type ButtonProps = ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants> & {
    iconOnly?: boolean
    iconLeading?: IconComponent | React.ReactNode
    iconTrailing?: IconComponent | React.ReactNode
    isLoading?: boolean
    showTextWhileLoading?: boolean
  }

function Button({
  className,
  variant = 'default',
  size = 'xs',
  iconOnly,
  iconLeading: IconLeading,
  iconTrailing: IconTrailing,
  isLoading,
  showTextWhileLoading,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const isLink =
    variant === 'link' ||
    variant === 'link-gray' ||
    variant === 'link-destructive'
  const childArray = React.Children.toArray(children)
  const hasIconProps = Boolean(IconLeading || IconTrailing)
  const isIconOnly =
    iconOnly ??
    ((hasIconProps && !children) ||
      (typeof size === 'string' && size.startsWith('icon')) ||
      (childArray.length > 0 &&
        childArray.every(isIconElement) &&
        !childArray.some(
          (child) => typeof child === 'string' || typeof child === 'number'
        )))

  const isDisabled = disabled || isLoading

  return (
    <ButtonPrimitive
      data-slot="button"
      data-loading={isLoading || undefined}
      data-icon-only={isIconOnly || undefined}
      disabled={isDisabled}
      className={cn(
        buttonVariants({ variant, size, className }),
        isLoading &&
          (showTextWhileLoading
            ? '[&>*:not([data-icon=loading]):not([data-text])]:hidden'
            : '[&>*:not([data-icon=loading])]:invisible'),
        isLoading && 'pointer-events-none'
      )}
      {...props}
    >
      {isValidElement(IconLeading) && IconLeading}
      {isIconComponent(IconLeading) && (
        <IconLeading data-icon="leading" className="size-5 shrink-0" />
      )}

      {isLoading && <ButtonSpinner showTextWhileLoading={showTextWhileLoading} />}

      {wrapButtonChildren(children, isLink)}

      {isValidElement(IconTrailing) && IconTrailing}
      {isIconComponent(IconTrailing) && (
        <IconTrailing data-icon="trailing" className="size-5 shrink-0" />
      )}
    </ButtonPrimitive>
  )
}

function isValidElement(value: unknown): value is React.ReactElement {
  return React.isValidElement(value)
}

export { Button }
export type { ButtonProps }
