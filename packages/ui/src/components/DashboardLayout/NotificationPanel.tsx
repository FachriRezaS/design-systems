import * as React from 'react';
import { cn } from '../../utils/cn';

export interface NotificationPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  isOpen: boolean;
  onClose: () => void;
  children?: React.ReactNode;
}

export function NotificationPanel({ isOpen, onClose, children, className, ...props }: NotificationPanelProps) {
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-30 transition-opacity"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      
      {/* Panel */}
      <div
        className={cn(
          "fixed inset-y-0 right-0 z-40 w-full max-w-sm bg-white shadow-xl transform transition-transform duration-300 ease-in-out flex flex-col",
          isOpen ? "translate-x-0" : "translate-x-full",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </>
  );
}
