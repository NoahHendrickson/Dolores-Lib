import type { Meta, StoryObj } from '@storybook/react-vite'
import { SealCheck, User } from '@phosphor-icons/react'

import { cn } from '@/lib/utils'

import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from './avatar'

const sizeClasses = {
  xs: 'size-6',
  sm: 'size-8',
  md: 'size-10',
  lg: 'size-12',
  xl: 'size-14',
  '2xl': 'size-16',
} as const

type AvatarStoryArgs = {
  size?: keyof typeof sizeClasses
  src?: string | null
  alt?: string
  initials?: string
  status?: 'online' | 'offline'
  verified?: boolean
  border?: boolean
  contrastBorder?: boolean
  rounded?: boolean
  count?: number
}

function StoryAvatar({
  size = 'md',
  src,
  alt,
  initials,
  status,
  verified,
  border,
  rounded = true,
  count,
}: AvatarStoryArgs) {
  return (
    <Avatar
      className={cn(
        sizeClasses[size],
        rounded ? 'rounded-full' : 'rounded-md',
        border && 'ring-1 ring-secondary_alt',
      )}
    >
      {src ? <AvatarImage src={src} alt={alt} /> : null}
      <AvatarFallback className={cn(rounded ? 'rounded-full' : 'rounded-md')}>
        {initials ? (
          initials
        ) : src ? (
          alt?.slice(0, 2)
        ) : (
          <User aria-hidden className="size-4 text-muted-foreground" />
        )}
      </AvatarFallback>
      {status ? (
        <AvatarBadge
          className={cn(
            'size-2.5 ring-background',
            status === 'online' ? 'bg-success-solid' : 'bg-fg-disabled_subtle',
          )}
        />
      ) : null}
      {verified ? (
        <AvatarBadge className="size-3.5 bg-brand-solid text-white ring-background">
          <SealCheck aria-hidden className="size-2.5" weight="fill" />
        </AvatarBadge>
      ) : null}
      {count != null ? (
        <AvatarBadge className="size-auto min-w-5 px-1 text-[10px] font-semibold ring-background">
          {count}
        </AvatarBadge>
      ) : null}
    </Avatar>
  )
}

const meta = {
  title: 'Base/Avatar/Avatar',
  component: StoryAvatar as never,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] },
    src: { control: 'text' },
    alt: { control: 'text' },
    initials: { control: 'text' },
    status: { control: 'select', options: [undefined, 'online', 'offline'] },
    verified: { control: 'boolean' },
    border: { control: 'boolean' },
    contrastBorder: { control: 'boolean' },
    rounded: { control: 'boolean' },
    count: { control: 'number' },
  },
  args: {
    size: 'md',
    src: 'https://www.untitledui.com/marketing/avatars/olivia-rhye/2x.webp',
    alt: 'Olivia Rhye',
    rounded: true,
  },
  render: (args) => <StoryAvatar {...args} />,
} satisfies Meta<AvatarStoryArgs>

export default meta
type Story = StoryObj<AvatarStoryArgs>

export const WithImage: Story = {}

export const WithInitials: Story = {
  args: { src: null, initials: 'OR' },
}

export const Placeholder: Story = {
  args: { src: null, initials: undefined },
}

export const Online: Story = { args: { status: 'online' } }
export const Offline: Story = { args: { status: 'offline' } }
export const Verified: Story = { args: { verified: true } }
export const WithCount: Story = { args: { count: 5 } }

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-end gap-3">
      {(['xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const).map((size) => (
        <StoryAvatar key={size} {...args} size={size} />
      ))}
    </div>
  ),
}
