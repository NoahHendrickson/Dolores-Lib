import type { Meta, StoryObj } from '@storybook/react-vite'
import { useId } from 'react'
import { fn } from 'storybook/test'

import { cn } from '@/lib/utils'

import { Field, FieldDescription, FieldLabel } from './field'
import { RadioGroup, RadioGroupItem } from './radio-group'

type Args = {
  label?: string
  isDisabled?: boolean
  orientation?: 'horizontal' | 'vertical'
  size?: 'sm' | 'md'
  onChange?: (value: string) => void
}

const radioOptions = [
  { value: 'immediate', label: 'Immediately', hint: 'Get every update as it happens.' },
  { value: 'daily', label: 'Daily', hint: 'One digest per day.' },
  { value: 'weekly', label: 'Weekly', hint: 'Summary every Monday.' },
] as const

function RadioOption({
  value,
  label,
  hint,
  size = 'sm',
  disabled,
}: {
  value: string
  label: string
  hint: string
  size?: 'sm' | 'md'
  disabled?: boolean
}) {
  const id = useId()

  return (
    <div className={cn('flex items-start', size === 'md' ? 'gap-3' : 'gap-2')}>
      <RadioGroupItem
        value={value}
        id={id}
        disabled={disabled}
        className={cn(size === 'md' && 'size-5', (label || hint) && 'mt-0.5')}
      />
      <div className={cn('inline-flex flex-col', size === 'md' && 'gap-0.5')}>
        <FieldLabel
          htmlFor={id}
          className={cn('text-secondary', size === 'md' && 'text-md font-medium')}
        >
          {label}
        </FieldLabel>
        <FieldDescription className={cn('text-tertiary', size === 'md' && 'text-md')}>
          {hint}
        </FieldDescription>
      </div>
    </div>
  )
}

function RadioGroupField({
  label,
  isDisabled,
  orientation = 'vertical',
  size = 'sm',
  onChange,
}: Args) {
  return (
    <Field className="gap-4" data-disabled={isDisabled || undefined}>
      {label && <FieldLabel>{label}</FieldLabel>}
      <RadioGroup
        disabled={isDisabled}
        onValueChange={onChange}
        className={cn(
          orientation === 'horizontal' ? 'flex flex-row flex-wrap gap-4' : 'flex flex-col gap-4',
        )}
      >
        {radioOptions.map((option) => (
          <RadioOption key={option.value} {...option} size={size} disabled={isDisabled} />
        ))}
      </RadioGroup>
    </Field>
  )
}

const meta: Meta<Args> = {
  title: 'Base/Radio/RadioGroup',
  component: RadioGroupField as never,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    isDisabled: { control: 'boolean' },
    orientation: { control: 'select', options: ['horizontal', 'vertical'] },
    size: { control: 'select', options: ['sm', 'md'] },
    onChange: { action: 'changed' },
  },
  args: {
    label: 'Notification frequency',
    onChange: fn(),
    orientation: 'vertical',
    size: 'sm',
  },
  render: (args) => <RadioGroupField {...args} />,
}

export default meta
type Story = StoryObj<Args>

export const Default: Story = {}
export const Horizontal: Story = { args: { orientation: 'horizontal' } }
export const SizeMd: Story = { args: { size: 'md' } }
export const Disabled: Story = { args: { isDisabled: true } }
