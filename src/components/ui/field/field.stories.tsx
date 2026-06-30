import type { Meta, StoryObj } from '@storybook/react-vite'

import { Input } from '../input'
import { Field, FieldDescription, FieldError, FieldLabel } from './field'

const meta = {
  title: 'Components/Field',
  component: Field,
} satisfies Meta<typeof Field>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Field className="w-80">
      <FieldLabel>Email</FieldLabel>
      <Input type="email" placeholder="dolores@example.com" />
      <FieldDescription>Used for release and accessibility reports.</FieldDescription>
      <FieldError match="valueMissing">Email is required.</FieldError>
    </Field>
  ),
}
