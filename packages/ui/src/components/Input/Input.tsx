import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

export const inputVariants = cva(
  'flex w-full px-4 py-2 text-on-surface placeholder:text-on-surface-variant focus:outline-none disabled:cursor-not-allowed disabled:opacity-30 transition-colors shadow-none',
  {
    variants: {
      variant: {
        filled: 'bg-surface-container-highest border-b border-on-surface-variant rounded-t-[4px] rounded-b-none hover:bg-surface-container-high focus:border-b-2 focus:border-primary',
        outlined: 'bg-transparent border border-outline rounded-[4px] hover:border-on-surface focus:border-2 focus:border-primary focus:ring-0',
      },
      size: {
        sm: 'h-10 text-xs',
        md: 'h-14', // M3 default height is 56px (h-14)
        lg: 'h-16 text-lg',
      },
      hasError: {
        true: 'border-error focus:border-error text-error placeholder:text-error',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'outlined',
      size: 'md',
      hasError: false,
    },
  }
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant, size, hasError, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(inputVariants({ variant, size, hasError, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

