import type { Meta, StoryObj } from '@storybook/react-vite'

import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from './message-scroller'

const meta = {
  title: 'Components/MessageScroller',
  component: MessageScroller,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof MessageScroller>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="h-80 w-96 rounded-lg border">
      <MessageScrollerProvider>
        <MessageScroller>
          <MessageScrollerViewport>
            <MessageScrollerContent className="gap-3 p-4">
              {Array.from({ length: 12 }, (_, index) => (
                <MessageScrollerItem key={index} scrollAnchor={index === 11}>
                  <div className="rounded-lg border bg-card p-3 text-sm">Message {index + 1}</div>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton direction="end" />
        </MessageScroller>
      </MessageScrollerProvider>
    </div>
  ),
}
