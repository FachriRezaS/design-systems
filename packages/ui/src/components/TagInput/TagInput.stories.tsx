import type { Meta, StoryObj } from '@storybook/react';
import { TagInput } from './TagInput';
import { Label } from '../Label';
import * as React from 'react';

const meta = {
  title: 'Components/Form Controls/TagInput',
  component: TagInput,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof TagInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [tags, setTags] = React.useState<string[]>(['React', 'Tailwind']);
    return (
      <div className="w-80 grid gap-2">
        <Label>Skills (Press Enter or Comma)</Label>
        <TagInput tags={tags} onChange={setTags} placeholder="Add a skill..." />
      </div>
    );
  },
};

export const MaxTags: Story = {
  render: () => {
    const [tags, setTags] = React.useState<string[]>(['HTML', 'CSS']);
    return (
      <div className="w-80 grid gap-2">
        <Label>Top 3 Skills (Max 3)</Label>
        <TagInput tags={tags} onChange={setTags} placeholder="Add a skill..." maxTags={3} />
      </div>
    );
  },
};
