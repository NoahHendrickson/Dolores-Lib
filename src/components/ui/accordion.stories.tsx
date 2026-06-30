import type { Meta, StoryObj } from '@storybook/react-vite'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './accordion'

const meta = {
  title: 'Components/Accordion',
  component: Accordion,
  args: {
    defaultValue: ['installation'],
  },
} satisfies Meta<typeof Accordion>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Accordion className="w-96" {...args}>
      <AccordionItem value="installation">
        <AccordionTrigger>How do I install Dolores-Lib?</AccordionTrigger>
        <AccordionContent>Install the package, import the global styles, and render the components you need.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="storybook">
        <AccordionTrigger>Does it include Storybook?</AccordionTrigger>
        <AccordionContent>Yes. Storybook is used to document and verify the component library.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}
