import type { Meta, StoryObj } from '@storybook/react';
import { PageHeader } from './PageHeader';
import { Button } from '../Button';
import * as React from 'react';

const meta = {
  title: 'Components/Layout/PageHeader',
  component: PageHeader,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Dashboard',
    description: 'Welcome back! Here is an overview of your store.',
    actions: (
      <>
        <Button variant="outlined">Export</Button>
        <Button>Create New</Button>
      </>
    ),
  },
};
