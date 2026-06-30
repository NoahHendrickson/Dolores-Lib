import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { Button } from './button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './sheet'

const meta = {
  title: 'Application/SlideoutMenu',
  component: SheetContent,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Side-anchored modal menu. Slides in from the right, dims the page, and traps focus. Composed of `SheetHeader`, scrollable body content, and `SheetFooter`. Wrap a trigger button in `SheetTrigger` from Base UI.',
      },
    },
  },
} satisfies Meta<typeof SheetContent>

export default meta
type Story = StoryObj<typeof meta>

function SlideoutDefaultStory() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open slideout</Button>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="flex w-full max-w-md flex-col gap-0 p-0 sm:max-w-md">
          <SheetHeader className="border-b border-secondary px-6 py-4">
            <SheetTitle className="text-lg font-semibold text-primary">Notifications</SheetTitle>
            <SheetDescription className="text-sm text-tertiary">
              Updates from the last 7 days.
            </SheetDescription>
          </SheetHeader>
          <div className="flex-1 overflow-y-auto px-6 py-4">
            <ul className="flex flex-col gap-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <li key={index} className="rounded-lg border border-secondary p-3">
                  <p className="text-sm font-medium text-secondary">Update #{index + 1}</p>
                  <p className="text-sm text-tertiary">A short example notification body.</p>
                </li>
              ))}
            </ul>
          </div>
          <SheetFooter className="mt-0 flex-row justify-end gap-2 border-t border-secondary px-6 py-4">
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="default" onClick={() => setOpen(false)}>
              Save
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  )
}

export const Default: Story = {
  render: () => <SlideoutDefaultStory />,
}

export const WithTrigger: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger render={<Button variant="secondary">Open via Trigger</Button>} />
      <SheetContent side="right" className="flex w-full max-w-md flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-secondary px-6 py-4">
          <SheetTitle className="text-lg font-semibold text-primary">Settings</SheetTitle>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto px-6 py-4">
          <p className="text-sm text-secondary">
            Triggered via <code className="text-tertiary">SheetTrigger</code>, which wires open/close
            state through Base UI.
          </p>
        </div>
      </SheetContent>
    </Sheet>
  ),
}
