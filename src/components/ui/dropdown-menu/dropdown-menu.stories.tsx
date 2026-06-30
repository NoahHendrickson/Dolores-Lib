import type { Meta, StoryObj } from '@storybook/react-vite'
import { DotsThreeVertical, PencilSimple, Gear, Trash, User } from '@phosphor-icons/react'

import { Button } from '../button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './dropdown-menu'

const meta = {
  title: 'Base/Dropdown/Dropdown',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Composable dropdown menu built on Base UI. Use `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, and `DropdownMenuSeparator`.',
      },
    },
  },
  render: () => (
    <div className="grid place-items-center py-10">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="secondary">Open menu</Button>} />
        <DropdownMenuContent>
          <DropdownMenuItem>
            <User aria-hidden />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Gear aria-hidden />
            Settings
          </DropdownMenuItem>
          <DropdownMenuItem>
            <PencilSimple aria-hidden />
            Edit
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">
            <Trash aria-hidden />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  ),
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const DotsTrigger: Story = {
  render: () => (
    <div className="grid place-items-center py-10">
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label="Open menu"
          render={
            <Button variant="ghost" iconLeading={DotsThreeVertical} aria-label="Open menu" />
          }
        />
        <DropdownMenuContent>
          <DropdownMenuItem>View</DropdownMenuItem>
          <DropdownMenuItem>Duplicate</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">
            <Trash aria-hidden />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  ),
}
