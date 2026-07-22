import type { Meta, StoryObj } from '@storybook/react';
import { Upload } from './Upload';

const meta = {
  title: 'Components/Form Controls/Upload',
  component: Upload,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Upload>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    onFileSelect: (files: File[]) => console.log(files),
    className: 'w-[400px]',
  },
};

export const Multiple: Story = {
  args: {
    onFileSelect: (files: File[]) => console.log(files),
    multiple: true,
    accept: 'image/png, image/jpeg',
    className: 'w-[400px]',
  },
};
