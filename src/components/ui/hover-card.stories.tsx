import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from './button'
import { HoverCard, HoverCardContent, HoverCardTrigger } from './hover-card'

const meta = {
  title: 'Components/HoverCard',
  component: HoverCardContent,
} satisfies Meta<typeof HoverCardContent>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <HoverCard>
      <HoverCardTrigger render={<Button variant="link">Dolores-Lib</Button>} />
      <HoverCardContent>
        A React component library built with Storybook, Base UI, and Tailwind CSS.
      </HoverCardContent>
    </HoverCard>
  ),
}
