import type { Meta, StoryObj } from '@storybook/react-vite'

import { Attachment, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle } from './attachment'

const meta = {
  title: 'Components/Attachment',
  component: Attachment,
} satisfies Meta<typeof Attachment>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Attachment className="w-80">
      <AttachmentMedia variant="icon">PDF</AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>component-audit.pdf</AttachmentTitle>
        <AttachmentDescription>248 KB</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
  ),
}
