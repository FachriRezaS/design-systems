import type { Meta, StoryObj } from '@storybook/react';
import { DatePicker, DateRangePicker, DateTimePicker } from './index';
import { useState } from 'react';

const meta = {
  title: 'Components/DatePicker',
  component: DatePicker,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof DatePicker>;

export default meta;

export const SingleDate: StoryObj<typeof DatePicker> = {
  render: () => {
    const [date, setDate] = useState<Date | undefined>();
    return (
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-gray-700">Select Date</label>
        <DatePicker date={date} onSelect={setDate} />
      </div>
    );
  }
};

export const DateRange: StoryObj<typeof DateRangePicker> = {
  render: () => {
    const [date, setDate] = useState<any>();
    return (
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-gray-700">Select Date Range</label>
        <DateRangePicker date={date} onSelect={setDate} />
      </div>
    );
  }
};

export const DateTime: StoryObj<typeof DateTimePicker> = {
  render: () => {
    const [date, setDate] = useState<Date | undefined>();
    return (
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-gray-700">Select Date & Time</label>
        <DateTimePicker date={date} onSelect={setDate} />
      </div>
    );
  }
};
