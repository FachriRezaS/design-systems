import * as React from 'react';
import { cn } from '../../utils/cn';
import { Button, type ButtonProps } from '../Button';

export interface IconButtonProps extends ButtonProps {
  icon: React.ReactNode;
  'aria-label': string; // Enforce accessibility for icon-only buttons
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, icon, size = 'icon', ...props }, ref) => {
    return (
      <Button
        ref={ref}
        className={cn("rounded-full", className)}
        size={size}
        {...props}
      >
        {icon}
      </Button>
    );
  }
);
IconButton.displayName = 'IconButton';
