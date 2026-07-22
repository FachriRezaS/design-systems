import type { Meta, StoryObj } from '@storybook/react';
import { EmptyState } from './EmptyState';
import { Button } from '../Button';
import { FileQuestion } from 'lucide-react';
import * as React from 'react';

const meta = {
  title: 'Components/Feedback/EmptyState',
  component: EmptyState,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    icon: <FileQuestion className="h-8 w-8" />,
    title: 'No projects found',
    description: 'You have not created any projects yet. Get started by creating your first project.',
    action: <Button>Create Project</Button>,
  },
};
