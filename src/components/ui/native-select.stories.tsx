import type { Meta, StoryObj } from '@storybook/react-vite'

import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from './native-select'

const meta = {
  title: 'Components/NativeSelect',
  component: NativeSelect,
  args: {
    defaultValue: 'storybook',
    'aria-label': 'Tooling',
  },
} satisfies Meta<typeof NativeSelect>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <NativeSelect className="w-64" {...args}>
      <NativeSelectOptGroup label="Tooling">
        <NativeSelectOption value="storybook">Storybook</NativeSelectOption>
        <NativeSelectOption value="vite">Vite</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  ),
}
