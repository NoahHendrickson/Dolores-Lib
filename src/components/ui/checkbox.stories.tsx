import type { Meta, StoryObj } from '@storybook/react-vite'
import { useId } from 'react'
import { expect, fn, userEvent, within } from 'storybook/test'

import { cn } from '@/lib/utils'

import { Checkbox } from './checkbox'
import { Field, FieldDescription, FieldLabel } from './field'

type CheckboxStoryArgs = {
  label?: string
  hint?: string
  size?: 'sm' | 'md'
  isDisabled?: boolean
  isSelected?: boolean
  isIndeterminate?: boolean
  onChange?: ReturnType<typeof fn>
}

function CheckboxField({
  label,
  hint,
  size = 'sm',
  isDisabled,
  isSelected,
  isIndeterminate,
  onChange,
}: CheckboxStoryArgs) {
  const id = useId()

  return (
    <Field className="w-max" data-disabled={isDisabled || undefined}>
      <div className={cn('flex items-start', size === 'md' ? 'gap-3' : 'gap-2')}>
        <Checkbox
          id={id}
          disabled={isDisabled}
          defaultChecked={isSelected}
          indeterminate={isIndeterminate}
          onCheckedChange={onChange}
          className={cn(size === 'md' && 'size-5', (label || hint) && 'mt-0.5')}
        />
        {(label || hint) && (
          <div className={cn('inline-flex flex-col', size === 'md' && 'gap-0.5')}>
            {label && (
              <FieldLabel
                htmlFor={id}
                className={cn('text-secondary', size === 'md' && 'text-md font-medium')}
              >
                {label}
              </FieldLabel>
            )}
            {hint && (
              <FieldDescription className={cn('text-tertiary', size === 'md' && 'text-md')}>
                {hint}
              </FieldDescription>
            )}
          </div>
        )}
      </div>
    </Field>
  )
}

const meta: Meta<CheckboxStoryArgs> = {
  title: 'Base/Checkbox/Checkbox',
  component: CheckboxField as never,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md'] },
    label: { control: 'text' },
    hint: { control: 'text' },
    isDisabled: { control: 'boolean' },
    isSelected: { control: 'boolean' },
    isIndeterminate: { control: 'boolean' },
    onChange: { action: 'changed' },
  },
  args: {
    label: 'Remember me',
    onChange: fn(),
  },
  render: (args) => <CheckboxField {...args} />,
}

export default meta
type Story = StoryObj<CheckboxStoryArgs>

export const Default: Story = {}
export const WithHint: Story = { args: { hint: 'Save my login on this device.' } }
export const Checked: Story = { args: { isSelected: true } }
export const Indeterminate: Story = { args: { isIndeterminate: true } }
export const Disabled: Story = { args: { isDisabled: true } }
export const SizeMd: Story = { args: { size: 'md' } }

export const ToggleInteraction: Story = {
  args: { label: 'Subscribe' },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const cb = canvas.getByRole('checkbox', { name: /subscribe/i })
    await expect(cb).not.toBeChecked()
    await userEvent.click(cb)
    await expect(cb).toBeChecked()
    await expect(args.onChange).toHaveBeenCalled()
  },
}
