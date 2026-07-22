import * as React from 'react';
import { cn } from '../../utils/cn';

export interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  ({ className, label, ...props }, ref) => {
    return (
      <label className={cn("flex items-center space-x-2 cursor-pointer", className)}>
        <input
          type="radio"
          ref={ref}
          className={cn(
            "h-5 w-5 border-2 border-gray-400 text-primary-600 focus:ring-primary-600 focus:ring-2 focus:ring-offset-2 transition-all duration-200 cursor-pointer",
            "hover:bg-primary-50 hover:border-primary-600",
            "disabled:cursor-not-allowed disabled:opacity-50"
          )}
          {...props}
        />
        {label && (
          <span className="text-sm font-medium text-gray-700 select-none">
            {label}
          </span>
        )}
      </label>
    );
  }
);
Radio.displayName = 'Radio';
