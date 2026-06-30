import type { Meta, StoryObj } from '@storybook/react-vite'

import { Kbd, KbdGroup } from './kbd'

const meta = {
  title: 'Components/Kbd',
  component: Kbd,
} satisfies Meta<typeof Kbd>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <KbdGroup>
      <Kbd className="text-foreground">Cmd</Kbd>
      <Kbd className="text-foreground">K</Kbd>
    </KbdGroup>
  ),
}
