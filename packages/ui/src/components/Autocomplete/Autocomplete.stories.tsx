import type { Meta, StoryObj } from '@storybook/react';
import { Autocomplete } from './Autocomplete';
import * as React from 'react';

const meta = {
  title: 'Components/Form Controls/Autocomplete',
  component: Autocomplete,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Autocomplete>;

export default meta;
type Story = StoryObj<typeof meta>;

const options = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Blueberry', value: 'blueberry' },
  { label: 'Grapes', value: 'grapes' },
  { label: 'Pineapple', value: 'pineapple' },
];

export const Default: Story = {
  render: () => {
    const [val, setVal] = React.useState('');
    return (
      <div className="w-72">
        <Autocomplete 
          options={options} 
          value={val} 
          onChange={setVal} 
          placeholder="Select a fruit..." 
        />
        <p className="mt-4 text-sm text-gray-500">Selected value: {val}</p>
      </div>
    );
  },
};
