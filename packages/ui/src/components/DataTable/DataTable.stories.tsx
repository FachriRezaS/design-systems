import type { Meta, StoryObj } from '@storybook/react';
import { DataTable } from './DataTable';
import { Badge } from '../Badge';
import { IconButton } from '../IconButton';
import { MoreHorizontal, Edit, Trash2 } from 'lucide-react';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '../DropdownMenu';

const meta = {
  title: 'Components/DataTable',
  component: DataTable,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof DataTable>;

export default meta;
type Story = StoryObj<typeof meta>;

const users = [
  { id: '1', name: 'Alice Smith', email: 'alice@example.com', role: 'Admin', status: 'Active' },
  { id: '2', name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'Inactive' },
  { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', role: 'Editor', status: 'Active' },
  { id: '4', name: 'Diana Prince', email: 'diana@example.com', role: 'Admin', status: 'Active' },
  { id: '5', name: 'Ethan Hunt', email: 'ethan@example.com', role: 'User', status: 'Pending' },
  { id: '6', name: 'Fiona Gallagher', email: 'fiona@example.com', role: 'User', status: 'Active' },
  { id: '7', name: 'George Lucas', email: 'george@example.com', role: 'Editor', status: 'Inactive' },
  { id: '8', name: 'Hannah Abbott', email: 'hannah@example.com', role: 'User', status: 'Active' },
  { id: '9', name: 'Ian Malcolm', email: 'ian@example.com', role: 'Editor', status: 'Pending' },
  { id: '10', name: 'Julia Roberts', email: 'julia@example.com', role: 'Admin', status: 'Active' },
  { id: '11', name: 'Kevin Hart', email: 'kevin@example.com', role: 'User', status: 'Inactive' },
  { id: '12', name: 'Laura Dern', email: 'laura@example.com', role: 'Editor', status: 'Active' },
];

const columns = [
  { key: 'id', title: 'ID', sortable: true },
  { key: 'name', title: 'Name', sortable: true },
  { key: 'email', title: 'Email', sortable: true },
  { 
    key: 'role', 
    title: 'Role',
    sortable: true,
    render: (item: any) => (
      <Badge intent={item.role === 'Admin' ? 'primary' : item.role === 'Editor' ? 'secondary' : 'neutral'} variant="soft">
        {item.role}
      </Badge>
    )
  },
  { 
    key: 'status', 
    title: 'Status',
    sortable: true,
    render: (item: any) => (
      <span className={
        item.status === 'Active' ? 'text-green-600 font-medium' : 
        item.status === 'Inactive' ? 'text-red-600 font-medium' : 
        'text-orange-500 font-medium'
      }>
        {item.status}
      </span>
    )
  },
  {
    key: 'actions',
    title: '',
    render: (item: any) => (
      <div className="flex justify-end">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <IconButton variant="text" size="sm" icon={<MoreHorizontal className="h-4 w-4" />} aria-label="Open menu" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem className="cursor-pointer">
              <Edit className="mr-2 h-4 w-4" /> Edit User
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer text-red-600 focus:bg-red-50 focus:text-red-700">
              <Trash2 className="mr-2 h-4 w-4" /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    )
  }
];

export const Default: Story = {
  args: {
    columns: columns.slice(0, 4), // Simple columns
    data: users.slice(0, 5),
    keyExtractor: (item: any) => item.id,
  },
};

export const FullFeatures: Story = {
  args: {
    columns,
    data: users,
    keyExtractor: (item: any) => item.id,
    selectable: true,
    sortable: true, // This is technically per-column, but we can have a story for it
    searchable: true,
    searchPlaceholder: "Search users...",
    pagination: true,
    pageSize: 5,
  },
};

export const LoadingState: Story = {
  args: {
    ...FullFeatures.args,
    isLoading: true,
  }
};

export const EmptyState: Story = {
  args: {
    columns: columns.slice(0, 4),
    data: [],
    keyExtractor: (item: any) => item.id,
  },
};
