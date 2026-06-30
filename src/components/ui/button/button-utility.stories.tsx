import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Gear, PencilSimple, Trash } from '@phosphor-icons/react'

import { ButtonUtility } from '../button-utility'

const meta = {
  title: 'Base/Buttons/Button Utility',
  component: ButtonUtility,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['xs', 'sm'] },
    color: { control: 'select', options: ['secondary', 'tertiary'] },
    icon: { control: false },
    disabled: { control: 'boolean' },
    tooltip: { control: 'text' },
    tooltipPlacement: {
      control: 'select',
      options: ['top', 'bottom', 'left', 'right'],
    },
    onClick: { action: 'clicked' },
  },
  args: {
    onClick: fn(),
    icon: Gear,
    tooltip: 'Settings',
    color: 'tertiary',
    size: 'xs',
  },
} satisfies Meta<typeof ButtonUtility>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Edit: Story = {
  args: { icon: PencilSimple, tooltip: 'Edit', color: 'secondary' },
}

export const Delete: Story = {
  args: { icon: Trash, tooltip: 'Delete' },
}

export const Row: Story = {
  render: (args) => (
    <div className="flex items-center gap-2">
      <ButtonUtility {...args} icon={PencilSimple} tooltip="Edit" />
      <ButtonUtility {...args} icon={Gear} tooltip="Settings" />
      <ButtonUtility {...args} icon={Trash} tooltip="Delete" />
    </div>
  ),
}
