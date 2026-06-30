import type { Meta, StoryObj } from '@storybook/react-vite'

import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from './item'

const meta = {
  title: 'Components/Item',
  component: Item,
} satisfies Meta<typeof Item>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <ItemGroup className="w-80">
      <Item role="listitem">
        <ItemMedia variant="icon">UI</ItemMedia>
        <ItemContent>
          <ItemTitle>Storybook coverage</ItemTitle>
          <ItemDescription>Every exported UI component has a story.</ItemDescription>
        </ItemContent>
      </Item>
    </ItemGroup>
  ),
}
