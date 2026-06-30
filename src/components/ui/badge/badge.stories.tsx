import type { Meta, StoryObj } from '@storybook/react-vite'
import { Star } from '@phosphor-icons/react'

import { cn } from '@/lib/utils'

import { Badge, type BadgeProps } from './badge'

type BadgeColor =
  | 'gray'
  | 'brand'
  | 'error'
  | 'warning'
  | 'success'
  | 'slate'
  | 'sky'
  | 'blue'
  | 'indigo'
  | 'purple'
  | 'pink'
  | 'orange'

type BadgeType = 'pill-color' | 'color' | 'modern'
type BadgeSize = 'sm' | 'md' | 'lg'

type BadgeStoryArgs = {
  type?: BadgeType
  size?: BadgeSize
  color?: BadgeColor
  children?: React.ReactNode
}

const filledColorClasses: Record<BadgeColor, string> = {
  gray: 'bg-utility-neutral-50 text-utility-neutral-700 ring-utility-neutral-200',
  brand: 'bg-utility-brand-50 text-utility-brand-700 ring-utility-brand-200',
  error: 'bg-utility-red-50 text-utility-red-700 ring-utility-red-200',
  warning: 'bg-utility-yellow-50 text-utility-yellow-700 ring-utility-yellow-200',
  success: 'bg-utility-green-50 text-utility-green-700 ring-utility-green-200',
  slate: 'bg-utility-slate-50 text-utility-slate-700 ring-utility-slate-200',
  sky: 'bg-utility-sky-50 text-utility-sky-700 ring-utility-sky-200',
  blue: 'bg-utility-blue-50 text-utility-blue-700 ring-utility-blue-200',
  indigo: 'bg-utility-indigo-50 text-utility-indigo-700 ring-utility-indigo-200',
  purple: 'bg-utility-purple-50 text-utility-purple-700 ring-utility-purple-200',
  pink: 'bg-utility-pink-50 text-utility-pink-700 ring-utility-pink-200',
  orange: 'bg-utility-orange-50 text-utility-orange-700 ring-utility-orange-200',
}

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'h-4 px-2 py-0 text-xs',
  md: 'h-5 px-2.5 py-0.5 text-sm',
  lg: 'h-6 px-3 py-1 text-sm',
}

function colorToVariant(color: BadgeColor): BadgeProps['variant'] {
  switch (color) {
    case 'brand':
      return 'default'
    case 'gray':
      return 'secondary'
    case 'error':
      return 'destructive'
    default:
      return 'ghost'
  }
}

function getBadgeAppearance({
  type = 'pill-color',
  size = 'md',
  color = 'brand',
}: BadgeStoryArgs): Pick<BadgeProps, 'variant' | 'className'> {
  if (type === 'modern' && color === 'gray') {
    return { variant: 'outline', className: sizeClasses[size] }
  }

  if (type === 'modern') {
    return {
      variant: 'outline',
      className: cn(
        sizeClasses[size],
        'rounded-md bg-primary text-secondary shadow-xs ring-1 ring-primary',
      ),
    }
  }

  const mappedVariant = colorToVariant(color)
  const usesVariantColors = color === 'brand' || color === 'gray' || color === 'error'
  const shapeClass = type === 'color' ? 'rounded-md' : 'rounded-full'

  return {
    variant: usesVariantColors ? mappedVariant : 'ghost',
    className: cn(
      sizeClasses[size],
      shapeClass,
      type !== 'modern' && 'ring-1 ring-inset',
      !usesVariantColors || type === 'color' ? filledColorClasses[color] : '',
    ),
  }
}

function DsBadge({ type, size, color, children, className }: BadgeStoryArgs & { className?: string }) {
  const appearance = getBadgeAppearance({ type, size, color })

  return (
    <Badge {...appearance} className={cn(appearance.className, className)}>
      {children}
    </Badge>
  )
}

const meta = {
  title: 'Base/Badges/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['pill-color', 'color', 'modern'],
    },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    color: {
      control: 'select',
      options: [
        'gray',
        'brand',
        'error',
        'warning',
        'success',
        'slate',
        'sky',
        'blue',
        'indigo',
        'purple',
        'pink',
        'orange',
      ],
    },
    children: { control: 'text' },
  },
  args: {
    type: 'pill-color',
    size: 'md',
    color: 'brand',
    children: 'Label',
  },
  render: (args) => <DsBadge {...args} />,
} satisfies Meta<BadgeStoryArgs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Pill: Story = { args: { type: 'pill-color' } }

export const Solid: Story = { args: { type: 'color' } }

export const Modern: Story = { args: { type: 'modern', color: 'gray' } }

export const ColorRow: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-2">
      {(['gray', 'brand', 'error', 'warning', 'success', 'blue', 'purple', 'pink'] as const).map((color) => (
        <DsBadge key={color} {...args} color={color}>
          {color}
        </DsBadge>
      ))}
    </div>
  ),
}

export const WithDot: Story = {
  render: (args) => {
    const appearance = getBadgeAppearance(args)
    const dotClass =
      args.color === 'success'
        ? 'bg-utility-green-500'
        : args.color === 'brand'
          ? 'bg-utility-brand-500'
          : 'bg-utility-neutral-500'

    return (
      <Badge {...appearance} className={appearance.className}>
        <span className={cn('size-1.5 shrink-0 rounded-full', dotClass)} aria-hidden="true" />
        Online
      </Badge>
    )
  },
}

export const WithIcon: Story = {
  render: (args) => {
    const appearance = getBadgeAppearance(args)

    return (
      <Badge {...appearance} className={appearance.className}>
        <Star aria-hidden="true" />
        Featured
      </Badge>
    )
  },
}
