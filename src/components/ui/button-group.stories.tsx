import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from './button'
import { ButtonGroup, ButtonGroupText } from './button-group'

const meta = {
  title: 'Components/ButtonGroup',
  component: ButtonGroup,
} satisfies Meta<typeof ButtonGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <ButtonGroup>
      <Button variant="outline">Preview</Button>
      <ButtonGroupText>or</ButtonGroupText>
      <Button variant="outline">Publish</Button>
    </ButtonGroup>
  ),
}
