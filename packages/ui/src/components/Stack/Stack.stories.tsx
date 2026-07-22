import type { Meta, StoryObj } from '@storybook/react';
import { Stack } from './Stack';
import { Button } from '../Button';
import * as React from 'react';

const meta = {
  title: 'Components/Layout/Stack',
  component: Stack,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Stack>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Vertical: Story = {
  render: () => (
    <Stack direction="col" spacing="md" className="w-[200px]">
      <div className="h-10 bg-primary-100 rounded-md p-2">Item 1</div>
      <div className="h-10 bg-primary-200 rounded-md p-2">Item 2</div>
      <div className="h-10 bg-primary-300 rounded-md p-2">Item 3</div>
    </Stack>
  ),
};

export const Horizontal: Story = {
  render: () => (
    <Stack direction="row" spacing="md" align="center">
      <Button variant="outlined">Cancel</Button>
      <Button>Save Changes</Button>
    </Stack>
  ),
};
