import type { Meta, StoryObj } from '@storybook/react';
import { Layout, LayoutHeader, LayoutContent, LayoutFooter } from './Layout';
import * as React from 'react';

const meta = {
  title: 'Components/Layout/Layout',
  component: Layout,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof Layout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Layout>
      <LayoutHeader>
        <div className="font-bold text-lg">App Name</div>
      </LayoutHeader>
      <LayoutContent>
        <div className="h-[400px] rounded-xl border-2 border-dashed border-gray-200 p-8 flex items-center justify-center text-gray-500">
          Main Content Area
        </div>
      </LayoutContent>
      <LayoutFooter>
        <div className="text-sm text-gray-500 text-center">© 2026 My App. All rights reserved.</div>
      </LayoutFooter>
    </Layout>
  ),
};
