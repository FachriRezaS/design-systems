import * as React from 'react';
import { cn } from '../../utils/cn';
import { DashboardLayoutContext } from './DashboardLayout';

export interface SidebarProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
}

export function Sidebar({ children, className, ...props }: SidebarProps) {
  const { isSidebarOpen, setSidebarOpen } = React.useContext(DashboardLayoutContext);

  return (
    <>
      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-20 bg-black/20 backdrop-blur-sm lg:hidden animate-in fade-in-0"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <aside
        className={cn(
          "bg-surface-container-low transition-all duration-300 ease-in-out z-30 flex flex-col",
          isSidebarOpen ? "w-64 translate-x-0" : "w-64 -translate-x-full lg:translate-x-0 lg:w-20",
          "fixed inset-y-0 left-0 lg:relative lg:block shrink-0",
          className
        )}
        {...props}
      >
        <div className="h-full w-full overflow-x-hidden overflow-y-auto flex flex-col">
          {children}
        </div>
      </aside>
    </>
  );
}
