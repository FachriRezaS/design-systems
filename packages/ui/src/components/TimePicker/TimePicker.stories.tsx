import type { Meta, StoryObj } from '@storybook/react';
import { TimePicker } from './TimePicker';
import { useState } from 'react';

const meta = {
  title: 'Components/TimePicker',
  component: TimePicker,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof TimePicker>;

export default meta;

export const Default: StoryObj<typeof TimePicker> = {
  render: () => {
    const [date, setDate] = useState<Date | undefined>(new Date());
    return (
      <div className="p-4 border rounded-xl shadow-premium bg-white">
        <div className="mb-4 text-sm font-medium text-gray-700 text-center">
          {date?.toLocaleTimeString()}
        </div>
        <TimePicker date={date} onChange={setDate} />
      </div>
    );
  }
};
