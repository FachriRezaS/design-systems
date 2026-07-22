import type { Meta, StoryObj } from '@storybook/react';
import { Textarea } from './Textarea';
import { Label } from '../Label';
import * as React from 'react';

const meta = {
  title: 'Components/Form Controls/Textarea',
  component: Textarea,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="grid w-[400px] gap-2">
      <Label htmlFor="message">Your message</Label>
      <Textarea placeholder="Type your message here." id="message" />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="grid w-[400px] gap-2">
      <Label htmlFor="message-2">Your message</Label>
      <Textarea placeholder="Type your message here." id="message-2" disabled />
    </div>
  ),
};

export const ErrorState: Story = {
  render: () => (
    <div className="grid w-[400px] gap-2">
      <Label htmlFor="message-3" className="text-red-500">Error</Label>
      <Textarea placeholder="Required field" id="message-3" error />
    </div>
  ),
};
