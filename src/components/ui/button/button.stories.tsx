import type { Meta, StoryObj } from '@storybook/react-vite'
import { ArrowRight, Plus } from '@phosphor-icons/react'
import { expect, fn, userEvent, within } from 'storybook/test'

import { Button } from './button'

const meta = {
  title: 'Base/Buttons/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['xs', 'sm', 'default', 'lg', 'xl'],
      description: 'Size of the button',
    },
    variant: {
      control: 'select',
      options: [
        'default',
        'secondary',
        'ghost',
        'destructive',
        'secondary-destructive',
        'tertiary-destructive',
        'link-gray',
        'link',
        'link-destructive',
      ],
      description: 'Visual color/variant',
    },
    disabled: { control: 'boolean' },
    isLoading: { control: 'boolean' },
    showTextWhileLoading: { control: 'boolean' },
    children: { control: 'text', description: 'Button label' },
    onClick: { action: 'clicked' },
  },
  args: {
    onClick: fn(),
    children: 'Button',
    size: 'xs',
    variant: 'default',
  },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Primary action button with dolores-ds chunky shadows, brand-blue fills, and shelf-aligned content.',
      },
    },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}

export const Secondary: Story = { args: { variant: 'secondary' } }

export const Tertiary: Story = { args: { variant: 'ghost' } }

export const Destructive: Story = {
  args: { variant: 'destructive', children: 'Delete' },
}

export const LinkGray: Story = {
  args: { variant: 'link-gray', children: 'Learn more' },
}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {(['xs', 'sm', 'default', 'lg', 'xl'] as const).map((size) => (
        <Button key={size} {...args} size={size}>
          {size === 'default' ? 'md' : size}
        </Button>
      ))}
    </div>
  ),
}

export const WithLeadingIcon: Story = {
  args: { iconLeading: Plus, children: 'New item' },
}

export const WithTrailingIcon: Story = {
  args: { iconTrailing: ArrowRight, children: 'Continue' },
}

export const IconOnly: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Pass `iconLeading` (or `iconTrailing`) without `children` and the Button auto-applies square `data-icon-only` padding. The chunky shadow + content translate carry over from the text variants on primary and secondary.',
      },
    },
  },
  render: () => {
    const variants = [
      'default',
      'secondary',
      'ghost',
      'destructive',
      'secondary-destructive',
      'tertiary-destructive',
    ] as const
    const sizes = ['xs', 'sm', 'default', 'lg', 'xl'] as const

    return (
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <span className="w-44 text-xs font-medium tracking-wide text-tertiary uppercase">
            variant / size
          </span>
          {sizes.map((size) => (
            <span
              key={size}
              className="inline-flex w-10 justify-center text-xs font-medium text-tertiary"
            >
              {size === 'default' ? 'md' : size}
            </span>
          ))}
        </div>
        {variants.map((variant) => (
          <div key={variant} className="flex items-center gap-3">
            <span className="w-44 text-sm text-secondary">{variant}</span>
            {sizes.map((size) => (
              <span key={size} className="inline-flex w-10 justify-center">
                <Button
                  variant={variant}
                  size={size}
                  iconLeading={Plus}
                  aria-label={`${variant} ${size}`}
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    )
  },
}

export const Loading: Story = {
  args: { isLoading: true, children: 'Saving' },
}

export const LoadingWithText: Story = {
  args: { isLoading: true, showTextWhileLoading: true, children: 'Saving' },
}

export const Disabled: Story = { args: { disabled: true } }

export const ClickInteraction: Story = {
  args: { children: 'Click me' },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: /click me/i }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
}
