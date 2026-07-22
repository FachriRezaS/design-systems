import type { Meta, StoryObj } from '@storybook/react';
import { FullscreenLoader } from './FullscreenLoader';
import { Button } from '../Button';
import * as React from 'react';

const meta = {
  title: 'Components/Feedback/FullscreenLoader',
  component: FullscreenLoader,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof FullscreenLoader>;

export default meta;
type Story = StoryObj<typeof meta>;

// Wrapper for demonstration purposes
const LoaderDemo = () => {
  const [isLoading, setIsLoading] = React.useState(false);

  const simulateLoading = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 3000); // hide after 3s
  };

  return (
    <>
      <Button onClick={simulateLoading}>Show Fullscreen Loader</Button>
      {isLoading && <FullscreenLoader message="Preparing your workspace..." />}
    </>
  );
};

export const Default: Story = {
  render: () => <LoaderDemo />,
};
