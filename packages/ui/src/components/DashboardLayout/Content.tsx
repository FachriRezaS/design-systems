import * as React from 'react';
import { cn } from '../../utils/cn';

export interface ContentProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
}

export function Content({ children, className, ...props }: ContentProps) {
  return (
    <main
      className={cn("flex-1 overflow-auto p-4 md:p-6 bg-gray-50/50", className)}
      {...props}
    >
      <div className="mx-auto max-w-7xl h-full">
        {children}
      </div>
    </main>
  );
}
