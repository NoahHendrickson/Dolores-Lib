import type { Meta, StoryObj } from '@storybook/react-vite'

import { Marker, MarkerContent, MarkerIcon } from './marker'

const meta = {
  title: 'Components/Marker',
  component: Marker,
} satisfies Meta<typeof Marker>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Marker className="w-80">
      <MarkerIcon>1</MarkerIcon>
      <MarkerContent>Document every exported component.</MarkerContent>
    </Marker>
  ),
}
