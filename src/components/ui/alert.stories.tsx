import type { Meta, StoryObj } from '@storybook/react-vite'

import { Alert, AlertAction, AlertDescription, AlertTitle } from './alert'

const meta = {
  title: 'Components/Alert',
  component: Alert,
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Alert className="w-96">
      <AlertTitle>Component library ready</AlertTitle>
      <AlertDescription>Dolores-Lib components can be documented and tested in Storybook.</AlertDescription>
      <AlertAction>View docs</AlertAction>
    </Alert>
  ),
}
