import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from './button'
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarTrigger } from './menubar'

const meta = {
  title: 'Components/Menubar',
  component: Menubar,
} satisfies Meta<typeof Menubar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger render={<Button variant="ghost">File</Button>} />
        <MenubarContent>
          <MenubarItem>New story</MenubarItem>
          <MenubarItem>Duplicate</MenubarItem>
          <MenubarSeparator />
          <MenubarItem>Export</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger render={<Button variant="ghost">View</Button>} />
        <MenubarContent>
          <MenubarItem>Show sidebar</MenubarItem>
          <MenubarItem>Show toolbar</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
}
