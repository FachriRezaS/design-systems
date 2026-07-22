import type { Meta, StoryObj } from '@storybook/react';
import { Calendar } from './Calendar';
import { useState } from 'react';

const meta = {
  title: 'Components/Calendar',
  component: Calendar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Calendar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [date, setDate] = useState<Date | undefined>(new Date());
    return (
      <div className="border rounded-xl shadow-premium inline-block">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate as any}
        />
      </div>
    );
  }
};

export const Multiple: Story = {
  render: () => {
    const [dates, setDates] = useState<Date[] | undefined>([]);
    return (
      <div className="border rounded-xl shadow-premium inline-block">
        <Calendar
          mode="multiple"
          selected={dates}
          onSelect={setDates as any}
        />
      </div>
    );
  }
};

export const Range: Story = {
  render: () => {
    const [range, setRange] = useState<any | undefined>();
    return (
      <div className="border rounded-xl shadow-premium inline-block">
        <Calendar
          mode="range"
          selected={range}
          onSelect={setRange as any}
          numberOfMonths={2}
        />
      </div>
    );
  }
};
