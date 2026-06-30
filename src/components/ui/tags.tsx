import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'
import { X } from '@phosphor-icons/react'

type TagSize = 'sm' | 'md' | 'lg'

const tagStyles: Record<
  TagSize,
  { root: string; close: string }
> = {
  sm: {
    root: 'gap-1 px-2 py-0.75 text-xs font-medium',
    close: 'size-3.5',
  },
  md: {
    root: 'gap-1.25 px-2.25 py-0.5 text-sm font-medium',
    close: 'size-4',
  },
  lg: {
    root: 'gap-1.5 px-2.5 py-1 text-sm font-medium',
    close: 'size-4',
  },
}

type TagGroupProps = {
  label: string
  size?: TagSize
  selectionMode?: 'none' | 'single' | 'multiple'
  className?: string
  children: ReactNode
}

function TagGroup({
  label,
  size = 'md',
  className,
  children,
}: TagGroupProps) {
  return (
    <div
      role="group"
      aria-label={label}
      data-size={size}
      className={cn('flex flex-wrap gap-2', className)}
    >
      {children}
    </div>
  )
}

type TagListProps<T extends { id: string; name: string }> = {
  items: T[]
  children: (item: T) => ReactNode
}

function TagList<T extends { id: string; name: string }>({
  items,
  children,
}: TagListProps<T>) {
  return <>{items.map((item) => children(item))}</>
}

type TagProps = {
  id?: string
  size?: TagSize
  onRemove?: () => void
  children: ReactNode
  className?: string
}

function Tag({
  size = 'md',
  onRemove,
  children,
  className,
}: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md bg-primary text-secondary ring-1 ring-primary ring-inset',
        tagStyles[size].root,
        className
      )}
    >
      {children}
      {onRemove ? (
        <button
          type="button"
          aria-label="Remove"
          onClick={onRemove}
          className="rounded-sm text-fg-quaternary hover:bg-primary_hover hover:text-fg-quaternary_hover"
        >
          <X className={tagStyles[size].close} />
        </button>
      ) : null}
    </span>
  )
}

export { Tag, TagGroup, TagList }
export type { TagGroupProps, TagListProps, TagProps, TagSize }
