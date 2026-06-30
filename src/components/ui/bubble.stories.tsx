import type { Meta, StoryObj } from '@storybook/react-vite'

import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from './bubble'

const meta = {
  title: 'Components/Bubble',
  component: Bubble,
} satisfies Meta<typeof Bubble>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <BubbleGroup className="w-96">
      <Bubble>
        <BubbleContent>Hello from Dolores-Lib.</BubbleContent>
        <BubbleReactions>Like</BubbleReactions>
      </Bubble>
      <Bubble align="end" variant="secondary">
        <BubbleContent>Storybook makes it easier to review components.</BubbleContent>
      </Bubble>
    </BubbleGroup>
  ),
}
