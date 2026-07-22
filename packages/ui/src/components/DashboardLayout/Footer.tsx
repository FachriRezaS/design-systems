import * as React from 'react';
import { cn } from '../../utils/cn';

export interface FooterProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
}

export function Footer({ children, className, ...props }: FooterProps) {
  return (
    <footer
      className={cn("bg-white border-t border-gray-200 py-4 px-6 text-sm text-gray-500 shrink-0", className)}
      {...props}
    >
      {children}
    </footer>
  );
}
