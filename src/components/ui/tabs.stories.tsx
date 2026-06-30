import type { Meta, StoryObj } from '@storybook/react-vite'
import { ChartBar, Gear, User } from '@phosphor-icons/react'
import { expect, userEvent, within } from 'storybook/test'

import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs'

type TabType =
  | 'button-brand'
  | 'button-gray'
  | 'button-border'
  | 'button-minimal'
  | 'underline'

type Args = {
  size?: 'sm' | 'md'
  type?: TabType
  fullWidth?: boolean
  withIcons?: boolean
  withBadges?: boolean
}

function getTabsListProps(type: TabType = 'underline', fullWidth?: boolean) {
  switch (type) {
    case 'underline':
      return {
        variant: 'line' as const,
        className: cn(fullWidth && 'w-full gap-4'),
      }
    case 'button-brand':
      return {
        variant: 'default' as const,
        className:
          '[&_[data-slot=tabs-trigger][data-active]]:bg-brand-primary_alt [&_[data-slot=tabs-trigger][data-active]]:text-brand-secondary [&_[data-slot=tabs-trigger][data-active]_svg]:text-fg-brand-secondary_hover',
      }
    case 'button-gray':
      return {
        variant: 'default' as const,
        className:
          '[&_[data-slot=tabs-trigger]:hover]:bg-primary_hover [&_[data-slot=tabs-trigger][data-active]]:bg-primary_hover [&_[data-slot=tabs-trigger][data-active]]:text-secondary',
      }
    case 'button-border':
      return { variant: 'default' as const }
    case 'button-minimal':
      return { variant: 'default' as const }
    default: {
      const _exhaustive: never = type
      return _exhaustive
    }
  }
}

function tabTriggerClassName(size: 'sm' | 'md' = 'sm') {
  return size === 'md' ? 'gap-1.5 px-2.5 py-2.5 text-md' : undefined
}

function showPillColorBadge(type: TabType) {
  return type === 'underline' || type === 'button-brand'
}

function TabsExample({ size = 'sm', type = 'underline', fullWidth, withIcons, withBadges }: Args) {
  const listProps = getTabsListProps(type, fullWidth)
  const triggerSizeClass = tabTriggerClassName(size)
  const pillBadge = showPillColorBadge(type)

  return (
    <div className="w-full max-w-2xl">
      <Tabs defaultValue="overview">
        <TabsList variant={listProps.variant} className={listProps.className}>
          <TabsTrigger value="overview" className={triggerSizeClass}>
            {withIcons ? <ChartBar aria-hidden="true" /> : null}
            Overview
            {withBadges ? (
              <Badge variant={pillBadge ? 'default' : 'outline'} className="hidden md:inline-flex">
                12
              </Badge>
            ) : null}
          </TabsTrigger>
          <TabsTrigger value="members" className={triggerSizeClass}>
            {withIcons ? <User aria-hidden="true" /> : null}
            Members
            {withBadges ? (
              <Badge variant={pillBadge ? 'default' : 'outline'} className="hidden md:inline-flex">
                4
              </Badge>
            ) : null}
          </TabsTrigger>
          <TabsTrigger value="settings" className={triggerSizeClass}>
            {withIcons ? <Gear aria-hidden="true" /> : null}
            Settings
          </TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="pt-4 text-sm text-tertiary">
          Project overview goes here — recent activity, key metrics, and shortcuts.
        </TabsContent>
        <TabsContent value="members" className="pt-4 text-sm text-tertiary">
          Team members and their roles.
        </TabsContent>
        <TabsContent value="settings" className="pt-4 text-sm text-tertiary">
          Project preferences and integrations.
        </TabsContent>
      </Tabs>
    </div>
  )
}

const meta: Meta<Args> = {
  title: 'Application/Tabs/Tabs',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Accessible tabs built on Base UI. Compose `Tabs` + `TabsList` + `TabsTrigger` + `TabsContent`. The `TabsList` accepts `variant` (`default`, `line`) mapped from dolores-ds tab types (`button-brand`, `button-gray`, `button-border`, `button-minimal`, `underline`). Vertical orientation swaps `underline` for `line`.',
      },
    },
  },
  argTypes: {
    size: { control: 'select', options: ['sm', 'md'] },
    type: {
      control: 'select',
      options: ['button-brand', 'button-gray', 'button-border', 'button-minimal', 'underline'],
    },
    fullWidth: { control: 'boolean' },
    withIcons: { control: 'boolean' },
    withBadges: { control: 'boolean' },
  },
  args: {
    size: 'sm',
    type: 'underline',
    fullWidth: false,
    withIcons: false,
    withBadges: false,
  },
  render: (args) => <TabsExample {...args} />,
}

export default meta
type Story = StoryObj<Args>

export const Underline: Story = {}

export const ButtonBrand: Story = { args: { type: 'button-brand' } }
export const ButtonGray: Story = { args: { type: 'button-gray' } }
export const ButtonBorder: Story = { args: { type: 'button-border' } }
export const ButtonMinimal: Story = { args: { type: 'button-minimal' } }

export const SizeMd: Story = { args: { size: 'md' } }
export const FullWidth: Story = { args: { type: 'underline', fullWidth: true } }
export const WithIcons: Story = { args: { withIcons: true } }
export const WithBadges: Story = { args: { type: 'underline', withBadges: true } }

export const Vertical: Story = {
  parameters: {
    docs: { description: { story: 'Vertical orientation. Use the `line` type instead of `underline`.' } },
  },
  render: () => (
    <Tabs orientation="vertical" defaultValue="overview">
      <div className="flex gap-6">
        <TabsList variant="line" orientation="vertical">
          <TabsTrigger value="overview">
            <ChartBar aria-hidden="true" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="members">
            <User aria-hidden="true" />
            Members
          </TabsTrigger>
          <TabsTrigger value="settings">
            <Gear aria-hidden="true" />
            Settings
          </TabsTrigger>
        </TabsList>
        <div className="flex-1 text-sm text-tertiary">
          <TabsContent value="overview">Project overview content.</TabsContent>
          <TabsContent value="members">Team members content.</TabsContent>
          <TabsContent value="settings">Settings content.</TabsContent>
        </div>
      </div>
    </Tabs>
  ),
}

export const SwitchInteraction: Story = {
  args: { type: 'underline' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByRole('tabpanel')).toHaveTextContent(/project overview/i)

    const membersTab = canvas.getByRole('tab', { name: /members/i })
    await userEvent.click(membersTab)
    await expect(canvas.getByRole('tabpanel')).toHaveTextContent(/team members/i)

    await userEvent.keyboard('{ArrowRight}{Enter}')
    await expect(canvas.getByRole('tabpanel')).toHaveTextContent(/project preferences/i)
  },
}
