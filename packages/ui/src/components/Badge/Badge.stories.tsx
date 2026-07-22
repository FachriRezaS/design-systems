import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from './Badge';

const meta = {
  title: 'Components/Badge',
  component: Badge,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['solid', 'soft', 'outline', 'glass'],
    },
    intent: {
      control: 'select',
      options: ['primary', 'secondary', 'error', 'success', 'warning', 'info', 'neutral'],
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Badge',
    variant: 'soft',
    intent: 'primary',
  },
};

export const SolidError: Story = {
  args: {
    children: 'Error',
    variant: 'solid',
    intent: 'error',
  },
};

export const OutlineSecondary: Story = {
  args: {
    children: 'Secondary',
    variant: 'outline',
    intent: 'secondary',
  },
};
