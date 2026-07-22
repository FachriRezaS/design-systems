import type { ReactNode } from 'react';
import { TooltipProvider } from '../Tooltip/Tooltip';

export interface DesignSystemProviderProps {
  children: ReactNode;
}

export function DesignSystemProvider({ children }: DesignSystemProviderProps) {
  return (
    <TooltipProvider delayDuration={300}>
      {children}
    </TooltipProvider>
  );
}
