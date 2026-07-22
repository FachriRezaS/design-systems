import type { Meta, StoryObj } from '@storybook/react';
import { ErrorState } from './ErrorState';
import { Button } from '../Button';
import * as React from 'react';

const meta = {
  title: 'Components/Feedback/ErrorState',
  component: ErrorState,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof ErrorState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    action: <Button variant="outlined">Try Again</Button>,
  },
};
