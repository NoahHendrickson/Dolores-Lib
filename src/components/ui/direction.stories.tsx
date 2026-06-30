import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from './button'
import { DirectionProvider } from './direction'

const meta = {
  title: 'Components/Direction',
  component: DirectionProvider,
} satisfies Meta<typeof DirectionProvider>

export default meta
type Story = StoryObj<typeof meta>

export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div className="flex w-80 items-center justify-between rounded-lg border p-4">
        <span>RTL layout</span>
        <Button variant="outline">Action</Button>
      </div>
    </DirectionProvider>
  ),
}
