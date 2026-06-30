import type { Meta, StoryObj } from '@storybook/react-vite'
import { useId } from 'react'
import { expect, fn, userEvent, within } from 'storybook/test'

import { cn } from '@/lib/utils'

import { Field, FieldDescription, FieldLabel } from './field'
import { Switch } from './switch'

type SwitchStoryArgs = {
  size?: 'sm' | 'md'
  slim?: boolean
  label?: string
  hint?: string
  isDisabled?: boolean
  isSelected?: boolean
  defaultSelected?: boolean
  onChange?: ReturnType<typeof fn>
}

function SwitchField({
  label,
  hint,
  size = 'sm',
  slim,
  isDisabled,
  isSelected,
  defaultSelected,
  onChange,
}: SwitchStoryArgs) {
  const id = useId()

  return (
    <Field className="w-max" data-disabled={isDisabled || undefined}>
      <div className={cn('flex items-start', size === 'md' ? 'gap-3' : 'gap-2')}>
        <Switch
          id={id}
          size={size === 'md' ? 'default' : 'sm'}
          disabled={isDisabled}
          defaultChecked={defaultSelected ?? isSelected}
          onCheckedChange={onChange}
          className={slim ? 'mt-0.5' : undefined}
        />
        {(label || hint) && (
          <div className={cn('flex flex-col', size === 'md' && 'gap-0.5')}>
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

const meta: Meta<SwitchStoryArgs> = {
  title: 'Base/Toggle/Toggle',
  component: SwitchField as never,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md'] },
    slim: { control: 'boolean' },
    label: { control: 'text' },
    hint: { control: 'text' },
    isDisabled: { control: 'boolean' },
    isSelected: { control: 'boolean' },
    defaultSelected: { control: 'boolean' },
    onChange: { action: 'changed' },
  },
  args: {
    label: 'Email notifications',
    onChange: fn(),
  },
  render: (args) => <SwitchField {...args} />,
}

export default meta
type Story = StoryObj<SwitchStoryArgs>

export const Default: Story = {}
export const On: Story = { args: { defaultSelected: true } }
export const WithHint: Story = {
  args: { hint: 'Receive product updates and announcements.' },
}
export const Slim: Story = { args: { slim: true } }
export const SizeMd: Story = { args: { size: 'md' } }
export const Disabled: Story = { args: { isDisabled: true } }

export const ToggleInteraction: Story = {
  args: { label: 'Push notifications' },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const sw = canvas.getByRole('switch', { name: /push notifications/i })
    await expect(sw).not.toBeChecked()
    await userEvent.click(sw)
    await expect(sw).toBeChecked()
    await expect(args.onChange).toHaveBeenCalled()
  },
}
