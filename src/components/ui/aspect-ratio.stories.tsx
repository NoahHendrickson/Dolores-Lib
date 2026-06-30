import type { Meta, StoryObj } from '@storybook/react-vite'

import { AspectRatio } from './aspect-ratio'

const meta = {
  title: 'Components/AspectRatio',
  component: AspectRatio,
  args: {
    ratio: 16 / 9,
  },
} satisfies Meta<typeof AspectRatio>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <AspectRatio className="w-80 overflow-hidden rounded-lg border bg-muted" {...args}>
      <div className="flex size-full items-center justify-center text-sm text-foreground">16:9 preview</div>
    </AspectRatio>
  ),
}
