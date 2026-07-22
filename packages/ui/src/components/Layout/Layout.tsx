import * as React from 'react';
import { cn } from '../../utils/cn';

export const Layout = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex min-h-screen flex-col bg-gray-50", className)}
      {...props}
    />
  )
);
Layout.displayName = 'Layout';

export const LayoutHeader = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  ({ className, ...props }, ref) => (
    <header
      ref={ref}
      className={cn("sticky top-0 z-30 flex h-16 w-full items-center border-b border-gray-200 bg-white/80 px-6 backdrop-blur-md", className)}
      {...props}
    />
  )
);
LayoutHeader.displayName = 'LayoutHeader';

export const LayoutContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <main
      ref={ref}
      className={cn("flex-1 p-6 md:p-8", className)}
      {...props}
    />
  )
);
LayoutContent.displayName = 'LayoutContent';

export const LayoutFooter = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  ({ className, ...props }, ref) => (
    <footer
      ref={ref}
      className={cn("w-full border-t border-gray-200 bg-white p-6", className)}
      {...props}
    />
  )
);
LayoutFooter.displayName = 'LayoutFooter';
