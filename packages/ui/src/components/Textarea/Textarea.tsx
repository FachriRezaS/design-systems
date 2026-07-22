import * as React from 'react';
import { cn } from '../../utils/cn';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          'flex min-h-[80px] w-full rounded-md border border-gray-400 bg-transparent px-4 py-3 text-sm placeholder:text-gray-500 focus:outline-none focus:border-primary-600 focus:ring-1 focus:ring-primary-600 disabled:cursor-not-allowed disabled:opacity-50 transition-colors hover:border-gray-900 shadow-none',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = 'Textarea';
