import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'

import { cn } from '@/lib/utils'

import { Field, FieldDescription, FieldLabel } from './field'
import { Textarea } from './textarea'

type TextAreaStoryArgs = {
  label?: string
  hint?: string
  placeholder?: string
  rows?: number
  isDisabled?: boolean
  isInvalid?: boolean
  isRequired?: boolean
  onChange?: ReturnType<typeof fn>
}

function TextAreaField({
  label,
  hint,
  placeholder,
  rows,
  isDisabled,
  isInvalid,
  isRequired,
  onChange,
}: TextAreaStoryArgs) {
  return (
    <Field className="w-full">
      {label && <FieldLabel>{label}</FieldLabel>}
      <Textarea
        placeholder={placeholder}
        rows={rows}
        disabled={isDisabled}
        aria-invalid={isInvalid || undefined}
        required={isRequired}
        onChange={onChange}
      />
      {hint && (
        <FieldDescription className={cn(isInvalid && 'text-destructive')}>{hint}</FieldDescription>
      )}
    </Field>
  )
}

const meta: Meta<TextAreaStoryArgs> = {
  title: 'Base/Textarea/TextArea',
  component: TextAreaField as never,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    hint: { control: 'text' },
    placeholder: { control: 'text' },
    rows: { control: 'number' },
    isDisabled: { control: 'boolean' },
    isInvalid: { control: 'boolean' },
    isRequired: { control: 'boolean' },
    onChange: { action: 'changed' },
  },
  args: {
    label: 'Description',
    placeholder: 'Enter a description...',
    rows: 4,
    onChange: fn(),
  },
  render: (args) => <TextAreaField {...args} />,
}

export default meta
type Story = StoryObj<TextAreaStoryArgs>

export const Default: Story = {}
export const WithHint: Story = { args: { hint: 'Maximum 280 characters.' } }
export const Invalid: Story = {
  args: { isInvalid: true, hint: 'Please enter at least 10 characters.' },
}
export const Disabled: Story = { args: { isDisabled: true } }
