import type { Meta, StoryObj } from '@storybook/react';
import { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent } from './Card';
import { Button } from '../Button';
import * as React from 'react';

const meta = {
  title: 'Components/Card',
  component: Card,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['elevated', 'filled', 'outlined'],
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

const CardTemplate = (args: any) => (
  <Card className="w-[350px]" {...args}>
    <CardHeader>
      <CardTitle>Create project</CardTitle>
      <CardDescription>Deploy your new project in one-click.</CardDescription>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-on-surface-variant">Form goes here...</p>
    </CardContent>
    <CardFooter className="flex justify-between">
      <Button variant="text">Cancel</Button>
      <Button variant="filled">Deploy</Button>
    </CardFooter>
  </Card>
);

export const Elevated: Story = {
  render: CardTemplate,
  args: {
    variant: 'elevated',
  },
};

export const Filled: Story = {
  render: CardTemplate,
  args: {
    variant: 'filled',
  },
};

export const Outlined: Story = {
  render: CardTemplate,
  args: {
    variant: 'outlined',
  },
};
