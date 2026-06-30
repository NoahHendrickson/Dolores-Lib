import type { Meta, StoryObj } from '@storybook/react-vite'

import { Avatar, AvatarFallback } from './avatar'
import { Bubble, BubbleContent } from './bubble'
import { Message, MessageAvatar, MessageContent, MessageGroup } from './message'

const meta = {
  title: 'Components/Message',
  component: Message,
} satisfies Meta<typeof Message>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <MessageGroup className="w-96">
      <Message>
        <MessageAvatar>
          <Avatar>
            <AvatarFallback className="text-foreground">DL</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <Bubble>
            <BubbleContent>Storybook now documents the message components.</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </MessageGroup>
  ),
}
