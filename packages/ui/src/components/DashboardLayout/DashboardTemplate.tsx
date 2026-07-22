import * as React from 'react';
import { DashboardLayout, useDashboardContext } from './DashboardLayout';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { Content } from './Content';
import { NotificationPanel } from './NotificationPanel';
import { Button } from '../Button';
import { Avatar, AvatarFallback, AvatarImage } from '../Avatar';
import { Input } from '../Input';
import { IconButton } from '../IconButton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../Card';
import { DataTable } from '../DataTable';
import { Progress } from '../Progress';
import { Skeleton } from '../Skeleton';
import { Badge } from '../Badge';
import { DatePicker } from '../DatePicker';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../Select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '../DropdownMenu';
import { Bell, Search, Home, BarChart2, Settings, Users, LogOut, Package, ArrowUpRight, ArrowDownRight, MoreVertical } from 'lucide-react';
import { cn } from '../../utils/cn';

// --- Internal Subcomponents ---

const SidebarItem = ({ icon: Icon, label, active }: { icon: any, label: string, active?: boolean }) => {
  const { isSidebarOpen } = useDashboardContext();

  return (
    <a
      href="#"
      className={cn(
        "flex items-center gap-3 px-3 py-2 rounded-full transition-colors whitespace-nowrap overflow-hidden",
        active
          ? "bg-primary-100 text-primary-900 font-bold"
          : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 font-medium"
      )}
    >
      <Icon className={cn("shrink-0", isSidebarOpen ? "w-5 h-5" : "w-6 h-6 mx-auto", active ? "text-primary-700" : "")} />
      <span className={cn("transition-opacity duration-200", !isSidebarOpen && "lg:hidden")}>{label}</span>
    </a>
  );
};

// --- Dummy Data ---
const recentOrders = [
  { id: 'ORD-001', customer: 'Alice Freeman', amount: '$320.00', status: 'Completed', date: '2026-07-20' },
  { id: 'ORD-002', customer: 'Bob Smith', amount: '$150.00', status: 'Processing', date: '2026-07-21' },
  { id: 'ORD-003', customer: 'Charlie Davis', amount: '$2,100.00', status: 'Completed', date: '2026-07-19' },
  { id: 'ORD-004', customer: 'Diana Ross', amount: '$45.00', status: 'Failed', date: '2026-07-18' },
];

const columns = [
  { title: 'Order ID', key: 'id' },
  { title: 'Customer', key: 'customer' },
  { title: 'Amount', key: 'amount' },
  {
    title: 'Status',
    key: 'status',
    render: (row: any) => {
      const status = row.status;
      if (status === 'Completed') return <Badge intent="success" variant="soft">Completed</Badge>;
      if (status === 'Processing') return <Badge intent="warning" variant="soft">Processing</Badge>;
      return <Badge intent="error" variant="soft">Failed</Badge>;
    }
  },
  { title: 'Date', key: 'date' },
];

// --- Public Template ---

export const DashboardTemplate = () => {
  const [isNotifOpen, setNotifOpen] = React.useState(false);
  const [date, setDate] = React.useState<Date | undefined>(new Date());

  return (
    <div className="bg-gray-50 min-h-screen font-sans w-full h-full">
      <DashboardLayout>
        <Sidebar className="py-4 border-r border-gray-200 bg-white shadow-sm">
          <div className="px-5 mb-8 flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 rounded-full bg-primary-600 shrink-0 flex items-center justify-center text-white font-bold shadow-md">
              <Package className="w-6 h-6" />
            </div>
            <h2 className="font-bold text-2xl text-gray-900 tracking-tight whitespace-nowrap">Design Sys</h2>
          </div>

          <nav className="flex-1 px-3 space-y-2 overflow-x-hidden">
            <SidebarItem icon={Home} label="Overview" active />
            <SidebarItem icon={BarChart2} label="Analytics" />
            <SidebarItem icon={Users} label="Customers" />
            <SidebarItem icon={Settings} label="Settings" />
          </nav>

          <div className="px-3 mt-auto">
            <SidebarItem icon={LogOut} label="Log out" />
          </div>
        </Sidebar>

        <div className="flex flex-col flex-1 overflow-hidden w-full h-full">
          <Header className="bg-white border-b border-gray-200 shadow-sm px-6 h-16 w-full">
            <div className="flex-1 max-w-md hidden md:block">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <Input
                  placeholder="Search orders, customers..."
                  className="pl-9 bg-gray-100 border-transparent focus:border-primary-600 focus:bg-white rounded-full h-10"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <IconButton
                icon={<Bell className="w-5 h-5" />}
                aria-label="Notifications"
                variant="text"
                className="text-gray-500 hover:bg-gray-100"
                onClick={() => setNotifOpen(true)}
              />

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-2 outline-none rounded-full ring-offset-2 focus-visible:ring-2 focus-visible:ring-primary-500">
                    <Avatar className="w-9 h-9 border-2 border-white shadow-sm">
                      <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026024d" />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 rounded-2xl p-2 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border-0">
                  <DropdownMenuLabel className="font-bold">John Doe</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="rounded-full">Profile</DropdownMenuItem>
                  <DropdownMenuItem className="rounded-full">Billing</DropdownMenuItem>
                  <DropdownMenuItem className="rounded-full">Team</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-red-600 focus:bg-red-50 focus:text-red-700 rounded-full font-medium">
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </Header>

          <Content className="p-4 md:p-8 w-full">
            <div className="flex flex-col gap-8 max-w-7xl mx-auto w-full">
              {/* Header Area */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">Dashboard</h1>
                  <p className="text-sm sm:text-base text-gray-500 mt-1">Welcome back! Here's your overview for today.</p>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <DatePicker date={date} onSelect={setDate} className="w-full sm:w-auto" />
                  <Button variant="filled" className="w-full sm:w-auto">Download Report</Button>
                </div>
              </div>

              {/* Metric Cards */}
              <div className="grid gap-6 md:grid-cols-3">
                <Card>
                  <CardHeader className="pb-2">
                    <CardDescription className="font-semibold text-gray-500 uppercase tracking-wider text-xs">Total Revenue</CardDescription>
                    <CardTitle className="text-3xl font-bold text-gray-900 mt-1">$45,231.89</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center text-sm font-medium text-green-600">
                      <ArrowUpRight className="w-4 h-4 mr-1" />
                      20.1% from last month
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardDescription className="font-semibold text-gray-500 uppercase tracking-wider text-xs">Active Subscriptions</CardDescription>
                    <CardTitle className="text-3xl font-bold text-gray-900 mt-1">+2,350</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center text-sm font-medium text-green-600">
                      <ArrowUpRight className="w-4 h-4 mr-1" />
                      18.2% from last month
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardDescription className="font-semibold text-gray-500 uppercase tracking-wider text-xs">Active Users</CardDescription>
                    <CardTitle className="text-3xl font-bold text-gray-900 mt-1">12,543</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center text-sm font-medium text-red-600">
                      <ArrowDownRight className="w-4 h-4 mr-1" />
                      4.1% from last month
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Complex Layout Area */}
              <div className="grid gap-6 md:grid-cols-3">
                <Card className="md:col-span-2 flex flex-col">
                  <CardHeader className="flex flex-row items-center justify-between pb-2 border-b border-gray-100">
                    <CardTitle className="text-xl">Recent Orders</CardTitle>
                    <IconButton icon={<MoreVertical className="w-4 h-4" />} aria-label="More" variant="text" size="sm" />
                  </CardHeader>
                  <CardContent className="p-0 flex-1 overflow-auto">
                    <DataTable
                      columns={columns}
                      data={recentOrders}
                      searchable={false}
                      keyExtractor={(item) => item.id}
                    />
                  </CardContent>
                </Card>

                <Card className="flex flex-col">
                  <CardHeader className="pb-2 border-b border-gray-100">
                    <CardTitle className="text-xl">System Status</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6 space-y-6">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm font-semibold text-gray-700">
                        <span>CPU Usage</span>
                        <span>45%</span>
                      </div>
                      <Progress value={45} className="h-3" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm font-semibold text-gray-700">
                        <span>Memory Usage</span>
                        <span>80%</span>
                      </div>
                      <Progress value={80} className="h-3 [&>div]:bg-amber-500" />
                    </div>

                    <div className="pt-4 mt-4 border-t border-gray-100">
                      <h4 className="text-sm font-bold text-gray-900 mb-3">Loading Tasks</h4>
                      <div className="space-y-3">
                        <Skeleton className="h-10 w-full rounded-xl" />
                        <Skeleton className="h-10 w-full rounded-xl" />
                        <Skeleton className="h-10 w-[80%] rounded-xl" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

            </div>
          </Content>
        </div>

        <NotificationPanel isOpen={isNotifOpen} onClose={() => setNotifOpen(false)}>
          <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 z-10 shadow-sm">
            <h3 className="font-bold text-xl text-gray-900">Notifications</h3>
            <IconButton
              icon={<span className="text-xl leading-none">&times;</span>}
              aria-label="Close notifications"
              variant="text"
              size="sm"
              onClick={() => setNotifOpen(false)}
              className="rounded-full bg-gray-100 hover:bg-gray-200"
            />
          </div>
          <div className="p-5 space-y-4">
            <div className="bg-primary-50 border border-primary-100 p-4 rounded-2xl">
              <h4 className="font-bold text-primary-900 text-sm">System Update Complete</h4>
              <p className="text-sm text-primary-700 mt-1 font-medium">Version 3.0 (Material Design) has been deployed successfully to production.</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 p-4 rounded-2xl">
              <h4 className="font-bold text-gray-900 text-sm">New User Registered</h4>
              <p className="text-sm text-gray-600 mt-1 font-medium">Alice Freeman just created an account.</p>
            </div>
          </div>
        </NotificationPanel>
      </DashboardLayout>
    </div>
  );
};
