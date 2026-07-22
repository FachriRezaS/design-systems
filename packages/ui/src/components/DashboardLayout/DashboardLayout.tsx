import * as React from 'react';
import { cn } from '../../utils/cn';

export interface DashboardLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const DashboardLayoutContext = React.createContext<{
  isSidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}>({
  isSidebarOpen: true,
  setSidebarOpen: () => {},
});

export const useDashboardContext = () => React.useContext(DashboardLayoutContext);

export function DashboardLayout({ children, className, ...props }: DashboardLayoutProps) {
  const [isSidebarOpen, setSidebarOpen] = React.useState(false);

  React.useEffect(() => {
    const checkScreenSize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
      }
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  return (
    <DashboardLayoutContext.Provider value={{ isSidebarOpen, setSidebarOpen }}>
      <div className={cn("flex h-screen w-full bg-gray-50 overflow-hidden", className)} {...props}>
        {children}
      </div>
    </DashboardLayoutContext.Provider>
  );
}
