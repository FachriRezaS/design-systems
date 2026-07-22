import * as React from 'react';
import { cn } from '../../utils/cn';
import { AlertTriangle } from 'lucide-react';

export interface ErrorStateProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  action?: React.ReactNode;
}

export const ErrorState = React.forwardRef<HTMLDivElement, ErrorStateProps>(
  ({ className, title = "Something went wrong", description = "An unexpected error occurred. Please try again later.", action, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-red-100 bg-red-50/50 p-8 text-center",
          className
        )}
        {...props}
      >
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600">
          <AlertTriangle className="h-8 w-8" />
        </div>
        <h3 className="mb-2 text-lg font-semibold text-gray-900">{title}</h3>
        <p className="mb-6 max-w-sm text-sm text-gray-500">{description}</p>
        {action && <div>{action}</div>}
      </div>
    );
  }
);
ErrorState.displayName = 'ErrorState';
