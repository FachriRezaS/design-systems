import type { Meta, StoryObj } from '@storybook/react';
import { ImageViewer } from './ImageViewer';
import * as React from 'react';

const meta = {
  title: 'Components/Feedback/ImageViewer',
  component: ImageViewer,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof ImageViewer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    src: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    alt: 'Abstract colorful background',
  },
};
