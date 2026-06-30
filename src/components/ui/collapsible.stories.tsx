import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from './button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './collapsible'

const meta = {
  title: 'Components/Collapsible',
  component: Collapsible,
  args: {
    defaultOpen: true,
  },
} satisfies Meta<typeof Collapsible>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Collapsible className="w-80" {...args}>
      <CollapsibleTrigger render={<Button variant="outline">Toggle release notes</Button>} />
      <CollapsibleContent className="pt-3 text-sm text-muted-foreground">
        Storybook now includes coverage for the component library.
      </CollapsibleContent>
    </Collapsible>
  ),
}
