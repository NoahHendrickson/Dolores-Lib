import type { Meta, StoryObj } from '@storybook/react-vite'

import { ScrollArea } from './scroll-area'

const meta = {
  title: 'Components/ScrollArea',
  component: ScrollArea,
} satisfies Meta<typeof ScrollArea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <ScrollArea className="h-40 w-72 rounded-md border p-4">
      <div className="space-y-2">
        {Array.from({ length: 18 }, (_, index) => (
          <p key={index} className="text-sm">
            Component story {index + 1}
          </p>
        ))}
      </div>
    </ScrollArea>
  ),
}
