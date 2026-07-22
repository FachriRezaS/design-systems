import type { Meta, StoryObj } from '@storybook/react';
import { Drawer, DrawerContent, DrawerHeader, DrawerFooter, DrawerTitle, DrawerDescription, DrawerTrigger } from './Drawer';
import { Button } from '../Button';
import * as React from 'react';

const meta = {
  title: 'Components/Drawer',
  component: Drawer,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outlined">Open Drawer</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Are you absolutely sure?</DrawerTitle>
          <DrawerDescription>
            This action cannot be undone. This will permanently delete your account
            and remove your data from our servers.
          </DrawerDescription>
        </DrawerHeader>
        <div className="p-4">
            <p>Main content area of the drawer...</p>
        </div>
        <DrawerFooter>
          <Button variant="outlined">Cancel</Button>
          <Button type="submit">Submit</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
};
