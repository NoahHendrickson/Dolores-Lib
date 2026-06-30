import type { Meta, StoryObj } from '@storybook/react-vite'
import { Warning } from '@phosphor-icons/react'
import { expect, fn, userEvent, within } from 'storybook/test'

import { Button } from '../button'
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogDivider,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './dialog'

type Args = {
  isDismissable?: boolean
  defaultOpen?: boolean
  triggerLabel?: string
  title?: string
  subtitle?: string
  body?: string
  confirmLabel?: string
  cancelLabel?: string
  destructive?: boolean
  onConfirm?: () => void
}

const meta: Meta<Args> = {
  title: 'Application/Modals/Dialog',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Accessible modal dialog built on Base UI. Header (title + subtitle + circular close button), divider, body, and footer where the primary action fills and the secondary hugs its content.',
      },
    },
    layout: 'centered',
  },
  argTypes: {
    isDismissable: { control: 'boolean', description: 'Allow click-outside / Escape to close' },
    defaultOpen: { control: 'boolean', description: 'Open the dialog on mount' },
    triggerLabel: { control: 'text' },
    title: { control: 'text' },
    subtitle: { control: 'text' },
    body: { control: 'text' },
    confirmLabel: { control: 'text' },
    cancelLabel: { control: 'text' },
    destructive: { control: 'boolean' },
    onConfirm: { action: 'confirmed' },
  },
  args: {
    isDismissable: true,
    defaultOpen: false,
    triggerLabel: 'Open dialog',
    title: 'Blog post published',
    subtitle: 'This is placeholder text',
    body: 'This blog post has been published. Team members will be able to edit this post and republish changes.',
    confirmLabel: 'Confirm',
    cancelLabel: 'Cancel',
    destructive: false,
    onConfirm: fn(),
  },
  render: (args) => (
    <Dialog defaultOpen={args.defaultOpen} disablePointerDismissal={!args.isDismissable}>
      <DialogTrigger render={<Button variant="secondary">{args.triggerLabel}</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{args.title}</DialogTitle>
          {args.subtitle ? <DialogDescription>{args.subtitle}</DialogDescription> : null}
        </DialogHeader>
        <DialogDivider />
        <DialogBody>
          {args.destructive ? (
            <div className="inline-flex size-12 items-center justify-center rounded-full bg-error-secondary text-fg-error-primary">
              <Warning className="size-6" aria-hidden="true" />
            </div>
          ) : null}
          <p>{args.body}</p>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary">{args.cancelLabel}</Button>} />
          <Button
            variant={args.destructive ? 'destructive' : 'default'}
            onClick={() => {
              args.onConfirm?.()
            }}
          >
            {args.confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}

export default meta
type Story = StoryObj<Args>

export const Default: Story = {}

export const OpenByDefault: Story = {
  args: { defaultOpen: true },
}

export const Destructive: Story = {
  args: {
    title: 'Delete project?',
    subtitle: 'This action is permanent.',
    body: 'This will permanently delete the project and all of its data. This cannot be undone.',
    confirmLabel: 'Delete',
    destructive: true,
  },
}

export const NotDismissable: Story = {
  args: {
    isDismissable: false,
    title: 'Required step',
    subtitle: 'You must respond to continue.',
    body: 'Clicking outside or pressing Escape will not close this dialog — please confirm or cancel.',
  },
}

export const OpenAndConfirm: Story = {
  args: { triggerLabel: 'Open and confirm' },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole('button', { name: /open and confirm/i })
    await userEvent.click(trigger)

    const dialog = await within(document.body).findByRole('dialog')
    await expect(dialog).toBeInTheDocument()

    const confirm = await within(dialog).findByRole('button', { name: /^confirm$/i })
    await userEvent.click(confirm)

    await expect(args.onConfirm).toHaveBeenCalledOnce()
  },
}
