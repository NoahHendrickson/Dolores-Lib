import type { Meta, StoryObj } from '@storybook/react-vite'

import { Progress, ProgressValue } from './progress'

type LabelPosition = 'right' | 'bottom' | 'top-floating' | 'bottom-floating'

type ProgressBarStoryArgs = {
  value: number
  min?: number
  max?: number
  labelPosition?: LabelPosition
}

function ProgressBar({
  value,
  min = 0,
  max = 100,
  labelPosition = 'right',
}: ProgressBarStoryArgs) {
  const percentage = ((value - min) * 100) / (max - min)
  const formattedValue = `${percentage.toFixed(0)}%`

  switch (labelPosition) {
    case 'right':
      return (
        <div className="flex items-center gap-3">
          <Progress
            value={value}
            min={min}
            max={max}
            className="flex-1 flex-row flex-nowrap items-center gap-3 [&>[data-slot=progress-track]]:order-first [&>[data-slot=progress-track]]:min-w-0 [&>[data-slot=progress-track]]:flex-1"
          >
            <ProgressValue className="order-last ml-0 shrink-0 text-sm font-medium text-secondary tabular-nums">
              {formattedValue}
            </ProgressValue>
          </Progress>
        </div>
      )
    case 'bottom':
      return (
        <div className="flex flex-col items-end gap-2">
          <Progress value={value} min={min} max={max} className="w-full">
            <span className="sr-only">Progress</span>
          </Progress>
          <span className="text-sm font-medium text-secondary tabular-nums">{formattedValue}</span>
        </div>
      )
    case 'top-floating':
      return (
        <div className="relative flex flex-col items-end gap-2">
          <Progress value={value} min={min} max={max} className="w-full">
            <span className="sr-only">Progress</span>
          </Progress>
          <div
            style={{ left: `${percentage}%` }}
            className="absolute -top-2 -translate-x-1/2 -translate-y-full rounded-lg bg-primary_alt px-3 py-2 shadow-lg ring-1 ring-secondary_alt"
          >
            <div className="text-xs font-semibold text-secondary tabular-nums">{formattedValue}</div>
          </div>
        </div>
      )
    case 'bottom-floating':
      return (
        <div className="relative flex flex-col items-end gap-2">
          <Progress value={value} min={min} max={max} className="w-full">
            <span className="sr-only">Progress</span>
          </Progress>
          <div
            style={{ left: `${percentage}%` }}
            className="absolute -bottom-2 -translate-x-1/2 translate-y-full rounded-lg bg-primary_alt px-3 py-2 shadow-lg ring-1 ring-secondary_alt"
          >
            <div className="text-xs font-semibold text-secondary">{formattedValue}</div>
          </div>
        </div>
      )
    default: {
      const _exhaustive: never = labelPosition
      return _exhaustive
    }
  }
}

const meta: Meta<ProgressBarStoryArgs> = {
  title: 'Base/Progress/ProgressBar',
  component: ProgressBar as never,
  tags: ['autodocs'],
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
    min: { control: 'number' },
    max: { control: 'number' },
    labelPosition: {
      control: 'select',
      options: ['right', 'bottom', 'top-floating', 'bottom-floating'],
    },
  },
  args: { value: 60, min: 0, max: 100, labelPosition: 'right' },
  render: (args) => (
    <div className="w-80 py-4">
      <ProgressBar {...args} />
    </div>
  ),
}

export default meta
type Story = StoryObj<ProgressBarStoryArgs>

export const Default: Story = {}
export const Quarter: Story = { args: { value: 25 } }
export const Full: Story = { args: { value: 100 } }
export const LabelBottom: Story = { args: { labelPosition: 'bottom' } }
export const TopFloating: Story = { args: { labelPosition: 'top-floating' } }
