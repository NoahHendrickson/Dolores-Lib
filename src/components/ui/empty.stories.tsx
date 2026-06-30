import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from './button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from './empty'

const meta = {
  title: 'Components/Empty',
  component: Empty,
} satisfies Meta<typeof Empty>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Empty className="w-96 border">
      <EmptyHeader>
        <EmptyMedia variant="icon">DL</EmptyMedia>
        <EmptyTitle>No components found</EmptyTitle>
        <EmptyDescription>Try adjusting your search or adding a new Storybook story.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>Add component</Button>
      </EmptyContent>
    </Empty>
  ),
}
