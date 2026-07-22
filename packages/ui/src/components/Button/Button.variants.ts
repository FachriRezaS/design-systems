import { cva } from 'class-variance-authority';

export const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-full text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-30 disabled:pointer-events-none active:scale-[0.98]',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-on-primary hover:bg-primary/90 hover:shadow-m3-elevation-1 focus-visible:ring-primary',
        secondary: 'bg-primary-container text-on-primary-container hover:bg-primary-container/80 focus-visible:ring-primary',
        outline: 'border border-outline bg-surface text-primary hover:bg-primary/10 focus-visible:ring-primary',
        ghost: 'bg-transparent text-primary hover:bg-primary/10 focus-visible:ring-primary',
        danger: 'bg-error text-on-error hover:bg-error/90 hover:shadow-m3-elevation-1 focus-visible:ring-error',
        elevated: 'bg-surface-container-low text-primary shadow-m3-elevation-1 hover:shadow-m3-elevation-2 hover:bg-surface-container focus-visible:ring-primary',
        glass: 'glass glass-hover text-gray-800 focus-visible:ring-gray-300',
      },
      size: {
        sm: 'h-9 px-4 text-xs',
        md: 'h-11 px-6',
        lg: 'h-14 px-8 text-lg',
        icon: 'h-10 w-10 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);
