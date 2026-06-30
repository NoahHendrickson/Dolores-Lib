import type { ComponentType, HTMLAttributes } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { EnvelopeSimple, Info, MagnifyingGlass } from '@phosphor-icons/react'
import { expect, fn, userEvent, within } from 'storybook/test'

import { Field, FieldDescription, FieldError, FieldLabel } from '../field/field'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '../input-group'
import { Input } from '../input'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../tooltip/tooltip'

type InputStoryArgs = {
  size?: 'sm' | 'md' | 'lg'
  label?: string
  hint?: string
  placeholder?: string
  isDisabled?: boolean
  isInvalid?: boolean
  isRequired?: boolean
  icon?: ComponentType<HTMLAttributes<HTMLOrSVGElement>>
  shortcut?: string
  tooltip?: string
  value?: string
  onChange?: React.ChangeEventHandler<HTMLInputElement>
}

function InputStory({
  label,
  hint,
  placeholder,
  isDisabled,
  isInvalid,
  isRequired,
  icon: Icon,
  shortcut,
  tooltip,
  value,
  onChange,
}: InputStoryArgs) {
  const inputProps = {
    placeholder,
    disabled: isDisabled,
    'aria-invalid': isInvalid || undefined,
    required: isRequired,
    value,
    onChange,
  }

  const inputControl =
    Icon || shortcut ? (
      <InputGroup className="w-full">
        {Icon ? (
          <InputGroupAddon>
            <Icon aria-hidden className="size-4" />
          </InputGroupAddon>
        ) : null}
        <InputGroupInput {...inputProps} />
        {shortcut ? (
          <InputGroupAddon align="inline-end">
            <InputGroupText>{shortcut}</InputGroupText>
          </InputGroupAddon>
        ) : null}
      </InputGroup>
    ) : (
      <Input {...inputProps} />
    )

  return (
    <Field className="w-80">
      {label ? (
        <div className="flex items-center gap-1">
          <FieldLabel>{label}</FieldLabel>
          {tooltip ? (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger
                  aria-label="More information"
                  className="inline-flex text-tertiary"
                  render={<Info aria-hidden className="size-4" />}
                />
                <TooltipContent>{tooltip}</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          ) : null}
        </div>
      ) : null}
      {inputControl}
      {hint ? (
        isInvalid ? (
          <FieldError>{hint}</FieldError>
        ) : (
          <FieldDescription>{hint}</FieldDescription>
        )
      ) : null}
    </Field>
  )
}

const meta: Meta<InputStoryArgs> = {
  title: 'Base/Input/Input',
  component: InputStory as never,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    label: { control: 'text' },
    hint: { control: 'text' },
    placeholder: { control: 'text' },
    isDisabled: { control: 'boolean' },
    isInvalid: { control: 'boolean' },
    isRequired: { control: 'boolean' },
    icon: { control: false },
    shortcut: { control: 'text' },
    tooltip: { control: 'text' },
    onChange: { action: 'changed' },
  },
  args: {
    label: 'Email',
    placeholder: 'olivia@untitledui.com',
    size: 'md',
    onChange: fn(),
  },
  render: (args) => <InputStory {...args} />,
}

export default meta
type Story = StoryObj<InputStoryArgs>

export const Default: Story = {}
export const WithIcon: Story = { args: { icon: EnvelopeSimple } }
export const WithHint: Story = {
  args: { hint: 'We will only use this for important account updates.' },
}
export const WithShortcut: Story = {
  args: {
    icon: MagnifyingGlass,
    label: 'Search',
    placeholder: 'Search...',
    shortcut: '⌘K',
  },
}
export const WithTooltip: Story = {
  args: { tooltip: 'We never share your email address.' },
}
export const Invalid: Story = {
  args: { isInvalid: true, hint: 'Please enter a valid email address.' },
}
export const Disabled: Story = {
  args: { isDisabled: true, value: 'olivia@untitledui.com' },
}
export const Required: Story = { args: { isRequired: true } }

export const TypingInteraction: Story = {
  args: { label: 'Your name', placeholder: 'Type here', icon: undefined },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByPlaceholderText(/type here/i)
    await userEvent.type(input, 'Olivia Rhye', { delay: 30 })
    await expect(input).toHaveValue('Olivia Rhye')
    await expect(args.onChange).toHaveBeenCalled()
  },
}
