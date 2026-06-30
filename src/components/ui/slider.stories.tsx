import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'

import { Slider } from './slider'

type SliderStoryArgs = {
  minValue?: number
  maxValue?: number
  step?: number
  isDisabled?: boolean
  formatOptions?: Intl.NumberFormatOptions
  defaultValue?: number[]
  onChange?: ReturnType<typeof fn>
}

const meta: Meta<SliderStoryArgs> = {
  title: 'Base/Slider/Slider',
  component: Slider,
  tags: ['autodocs'],
  argTypes: {
    minValue: { control: 'number' },
    maxValue: { control: 'number' },
    step: { control: 'number' },
    isDisabled: { control: 'boolean' },
    formatOptions: { control: 'object' },
    onChange: { action: 'changed' },
  },
  args: {
    minValue: 0,
    maxValue: 100,
    step: 1,
    defaultValue: [40],
    onChange: fn(),
  },
  render: (args) => (
    <div className="w-80 p-4">
      <Slider
        min={args.minValue}
        max={args.maxValue}
        step={args.step}
        defaultValue={args.defaultValue}
        disabled={args.isDisabled}
        onValueChange={args.onChange}
        aria-label="Slider"
      />
    </div>
  ),
}

export default meta
type Story = StoryObj<SliderStoryArgs>

export const Default: Story = {}
export const Range: Story = { args: { defaultValue: [25, 75] } }
export const Stepped: Story = { args: { step: 10, defaultValue: [50] } }
export const Disabled: Story = { args: { isDisabled: true } }
