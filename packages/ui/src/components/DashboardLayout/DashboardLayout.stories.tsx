import type { Meta, StoryObj } from '@storybook/react';
import { DashboardLayout } from './DashboardLayout';
import { DashboardTemplate } from './DashboardTemplate';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { Content } from './Content';
import { Home, Settings } from 'lucide-react';

const meta = {
  title: 'Templates/Dashboard',
  component: DashboardLayout,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof DashboardLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

// The monolithic, ready-to-use template
export const FullTemplate: Story = {
  name: 'Full Dashboard Template',
  render: () => <DashboardTemplate />,
};

// The barebones structure showing how to compose the dashboard
export const EmptyStructure: Story = {
  name: 'Structural Shell',
  render: () => (
    <div className="bg-gray-50 min-h-screen">
      <DashboardLayout>
        <Sidebar className="border-r border-gray-200 bg-white">
          <div className="p-4 border-b border-gray-100 font-bold">Logo</div>
          <nav className="p-2 space-y-1">
            <div className="flex items-center gap-2 p-2 bg-primary-50 text-primary-900 rounded-md">
              <Home className="w-4 h-4" /> Home
            </div>
            <div className="flex items-center gap-2 p-2 text-gray-600 rounded-md">
              <Settings className="w-4 h-4" /> Settings
            </div>
          </nav>
        </Sidebar>

        <div className="flex flex-col flex-1 overflow-hidden">
          <Header className="bg-white border-b border-gray-200 px-6 h-16 flex items-center justify-between">
            <div className="font-semibold text-gray-500">Header Search/Actions</div>
            <div className="w-8 h-8 rounded-full bg-gray-200"></div>
          </Header>

          <Content className="p-8">
            <div className="p-6 border-2 border-dashed border-gray-300 rounded-xl text-center text-gray-500 font-medium mt-10">
              Replace this with your main page content
            </div>
          </Content>
        </div>
      </DashboardLayout>
    </div>
  ),
};