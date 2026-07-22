import * as React from 'react';
import { cn } from '../../utils/cn';
import { Spinner } from '../Spinner';

export interface FullscreenLoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  message?: string;
}

export const FullscreenLoader = React.forwardRef<HTMLDivElement, FullscreenLoaderProps>(
  ({ className, message = "Loading...", ...props }, ref) => {
    // Prevent body scroll when loader is active
    React.useEffect(() => {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = 'unset';
      };
    }, []);

    return (
      <div
        ref={ref}
        className={cn(
          "fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm animate-in fade-in-0 duration-300",
          className
        )}
        {...props}
      >
        <Spinner size="lg" className="mb-4 text-primary-600" />
        {message && <p className="text-sm font-medium text-gray-700 animate-pulse">{message}</p>}
      </div>
    );
  }
);
FullscreenLoader.displayName = 'FullscreenLoader';
