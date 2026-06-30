import type { Meta, StoryObj } from '@storybook/react-vite'

import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from './combobox'

const frameworks = [
  { value: 'storybook', label: 'Storybook' },
  { value: 'vite', label: 'Vite' },
  { value: 'next', label: 'Next.js' },
]

const meta = {
  title: 'Components/Combobox',
  component: Combobox,
  args: {
    items: frameworks,
    defaultValue: frameworks[0],
  },
} satisfies Meta<typeof Combobox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Combobox {...args}>
      <ComboboxInput placeholder="Select framework" className="w-64" showTrigger={false} />
      <ComboboxContent>
        <ComboboxEmpty>No results found.</ComboboxEmpty>
        <ComboboxList>
          {(item: (typeof frameworks)[number]) => (
            <ComboboxItem key={item.value} value={item}>
              {item.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
}
