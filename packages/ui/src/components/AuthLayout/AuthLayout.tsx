import * as React from 'react';
import { cn } from '../../utils/cn';

export interface AuthLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  /** Choose between a centered card or a split screen layout. Defaults to 'centered' */
  layout?: 'centered' | 'split';
  /** The content to show on the branding/illustration side when using the 'split' layout. */
  illustration?: React.ReactNode;
}

export function AuthLayout({ children, layout = 'centered', illustration, className, ...props }: AuthLayoutProps) {
  if (layout === 'split') {
    return (
      <div className={cn("flex min-h-screen w-full bg-surface", className)} {...props}>
        {/* Left Side: Branding / Illustration (Hidden on mobile) */}
        <div className="hidden lg:flex w-1/2 bg-primary-50 items-center justify-center relative overflow-hidden">
          {illustration || (
            <div className="absolute inset-0 bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center p-12 text-center text-white">
              <div>
                <h1 className="text-4xl font-bold mb-4">Welcome Back</h1>
                <p className="text-primary-100 text-lg max-w-md mx-auto">
                  Sign in to access your dashboard, settings, and projects. Experience our new Material Design 3 features.
                </p>
              </div>
            </div>
          )}
        </div>
        
        {/* Right Side: Form Content */}
        <div className="flex flex-col flex-1 w-full lg:w-1/2 justify-center items-center p-6 md:p-12 lg:p-24 bg-surface-container-lowest">
          <div className="w-full max-w-md">
            {children}
          </div>
        </div>
      </div>
    );
  }

  // Default: Centered layout
  return (
    <div className={cn("flex min-h-screen w-full items-center justify-center bg-surface-container p-4 md:p-8", className)} {...props}>
      <div className="w-full max-w-md">
        {children}
      </div>
    </div>
  );
}
