import type { Meta, StoryObj } from '@storybook/react';
import { IconButton } from './IconButton';
import { Settings, Bell, Search } from 'lucide-react';

const meta = {
  title: 'Components/Feedback/IconButton',
  component: IconButton,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default= {
  args: {
    icon: <Settings className="h-5 w-5" />,
    'aria-label': 'Settings',
  },
};

export const Variants= {
  render: () => (
    <div className="flex gap-4">
      <IconButton icon={<Bell className="h-5 w-5" />} aria-label="Notifications" variant="primary" />
      <IconButton icon={<Search className="h-5 w-5" />} aria-label="Search" variant="secondary" />
      <IconButton icon={<Settings className="h-5 w-5" />} aria-label="Settings" variant="ghost" />
    </div>
  ),
};
