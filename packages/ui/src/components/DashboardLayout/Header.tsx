import * as React from 'react';
import { cn } from '../../utils/cn';
import { DashboardLayoutContext } from './DashboardLayout';
import { Menu } from 'lucide-react';

export interface HeaderProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
}

export function Header({ children, className, ...props }: HeaderProps) {
  const { isSidebarOpen, setSidebarOpen } = React.useContext(DashboardLayoutContext);

  return (
    <header
      className={cn("bg-surface h-16 flex items-center px-4 md:px-6 z-10 shrink-0 sticky top-0", className)}
      {...props}
    >
      <button
        onClick={() => setSidebarOpen(!isSidebarOpen)}
        className="mr-4 p-2 rounded-md hover:bg-surface-variant text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
        aria-label="Toggle Sidebar"
      >
        <Menu className="w-5 h-5" />
      </button>
      <div className="flex-1 flex items-center justify-between gap-4">
        {children}
      </div>
    </header>
  );
}
