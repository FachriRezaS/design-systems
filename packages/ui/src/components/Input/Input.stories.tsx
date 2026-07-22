import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './Input';

const meta = {
  title: 'Components/Form Controls/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['filled', 'outlined'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    hasError: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Outlined: Story = {
  args: {
    variant: 'outlined',
    placeholder: 'Enter text here...',
  },
};

export const Filled: Story = {
  args: {
    variant: 'filled',
    placeholder: 'Enter text here...',
  },
};

export const WithError: Story = {
  args: {
    variant: 'outlined',
    placeholder: 'Invalid input',
    hasError: true,
  },
};

export const Disabled: Story = {
  args: {
    variant: 'outlined',
    placeholder: 'Disabled input',
    disabled: true,
  },
};
