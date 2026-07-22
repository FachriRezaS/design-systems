import * as React from 'react';
import { AuthLayout } from './AuthLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '../Card';
import { Button } from '../Button';
import { Input } from '../Input';
import { Checkbox } from '../Checkbox';
import { Separator } from '../Separator';

// --- SVG Icons for Social Login ---
const GoogleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);

const MicrosoftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 21" width="20" height="20">
    <rect x="1" y="1" width="9" height="9" fill="#f25022"/>
    <rect x="1" y="11" width="9" height="9" fill="#00a4ef"/>
    <rect x="11" y="1" width="9" height="9" fill="#7fba00"/>
    <rect x="11" y="11" width="9" height="9" fill="#ffb900"/>
  </svg>
);

// --- Reusable Auth Components ---

export const SocialButtons = () => (
  <div className="flex flex-col gap-3 w-full">
    <Button variant="outlined" className="w-full flex items-center justify-center gap-2">
      <GoogleIcon />
      Continue with Google
    </Button>
    <Button variant="outlined" className="w-full flex items-center justify-center gap-2">
      <MicrosoftIcon />
      Continue with Microsoft
    </Button>
  </div>
);

export const AuthDivider = () => (
  <div className="flex items-center my-6">
    <Separator className="flex-1" />
    <span className="mx-4 text-sm text-on-surface-variant font-medium uppercase">Or</span>
    <Separator className="flex-1" />
  </div>
);

export const LoginForm = () => (
  <form className="space-y-4 w-full" onSubmit={(e) => e.preventDefault()}>
    <div className="space-y-1">
      <label className="text-sm font-medium text-on-surface">Email</label>
      <Input type="email" placeholder="john.doe@example.com" required />
    </div>
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-on-surface">Password</label>
        <a href="#" className="text-sm font-medium text-primary hover:underline">Forgot password?</a>
      </div>
      <Input type="password" placeholder="••••••••" required />
    </div>
    <div className="flex items-center space-x-2 pt-2 pb-4">
      <Checkbox id="remember" />
      <label htmlFor="remember" className="text-sm font-medium text-on-surface-variant leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer">
        Remember me for 30 days
      </label>
    </div>
    <Button type="submit" variant="filled" className="w-full">Sign In</Button>
  </form>
);

export const RegisterForm = () => (
  <form className="space-y-4 w-full" onSubmit={(e) => e.preventDefault()}>
    <div className="space-y-1">
      <label className="text-sm font-medium text-on-surface">Full Name</label>
      <Input type="text" placeholder="John Doe" required />
    </div>
    <div className="space-y-1">
      <label className="text-sm font-medium text-on-surface">Email</label>
      <Input type="email" placeholder="john.doe@example.com" required />
    </div>
    <div className="space-y-1">
      <label className="text-sm font-medium text-on-surface">Password</label>
      <Input type="password" placeholder="Create a strong password" required />
    </div>
    <div className="flex items-start space-x-2 pt-2 pb-4">
      <Checkbox id="terms" required />
      <label htmlFor="terms" className="text-sm font-medium text-on-surface-variant leading-tight peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer">
        I agree to the <a href="#" className="text-primary hover:underline">Terms of Service</a> and <a href="#" className="text-primary hover:underline">Privacy Policy</a>
      </label>
    </div>
    <Button type="submit" variant="filled" className="w-full">Create Account</Button>
  </form>
);

export const ResetPasswordForm = () => (
  <form className="space-y-4 w-full" onSubmit={(e) => e.preventDefault()}>
    <div className="space-y-1 pb-4">
      <label className="text-sm font-medium text-on-surface">Email Address</label>
      <Input type="email" placeholder="Enter your registered email" required />
    </div>
    <Button type="submit" variant="filled" className="w-full">Send Reset Link</Button>
  </form>
);

// --- Public Templates ---

export interface AuthTemplateProps {
  layout?: 'centered' | 'split';
  showSocialAuth?: boolean;
}

export const LoginTemplate = ({ layout = 'centered', showSocialAuth = true }: AuthTemplateProps) => {
  const content = (
    <>
      {showSocialAuth && (
        <>
          <SocialButtons />
          <AuthDivider />
        </>
      )}
      <LoginForm />
    </>
  );

  if (layout === 'split') {
    return (
      <AuthLayout layout="split">
        <div className="w-full">
          <div className="mb-8">
            <h2 className="text-3xl font-bold tracking-tight text-on-surface mb-2">Sign in to your account</h2>
            <p className="text-on-surface-variant">Welcome back! Please enter your details.</p>
          </div>
          {content}
          <p className="text-sm text-center text-on-surface-variant mt-8">
            Don't have an account? <a href="#" className="font-bold text-primary hover:underline">Sign up</a>
          </p>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout layout="centered">
      <Card className="w-full shadow-m3-elevation-2 border-0">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-2xl font-bold">Welcome back</CardTitle>
          <CardDescription>Enter your details to sign in to your account</CardDescription>
        </CardHeader>
        <CardContent>
          {content}
        </CardContent>
        <CardFooter className="flex justify-center border-t border-outline-variant pt-6">
          <p className="text-sm text-on-surface-variant">
            Don't have an account? <a href="#" className="font-bold text-primary hover:underline">Sign up</a>
          </p>
        </CardFooter>
      </Card>
    </AuthLayout>
  );
};

export const RegisterTemplate = ({ layout = 'centered', showSocialAuth = true }: AuthTemplateProps) => {
  const content = (
    <>
      {showSocialAuth && (
        <>
          <SocialButtons />
          <AuthDivider />
        </>
      )}
      <RegisterForm />
    </>
  );

  if (layout === 'split') {
    return (
      <AuthLayout layout="split">
        <div className="w-full">
          <div className="mb-8">
            <h2 className="text-3xl font-bold tracking-tight text-on-surface mb-2">Create an account</h2>
            <p className="text-on-surface-variant">Get started by creating your new account</p>
          </div>
          {content}
          <p className="text-sm text-center text-on-surface-variant mt-8">
            Already have an account? <a href="#" className="font-bold text-primary hover:underline">Sign in</a>
          </p>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout layout="centered">
      <Card className="w-full shadow-m3-elevation-2 border-0">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-2xl font-bold">Create an account</CardTitle>
          <CardDescription>Get started by creating your new account</CardDescription>
        </CardHeader>
        <CardContent>
          {content}
        </CardContent>
        <CardFooter className="flex justify-center border-t border-outline-variant pt-6">
          <p className="text-sm text-on-surface-variant">
            Already have an account? <a href="#" className="font-bold text-primary hover:underline">Sign in</a>
          </p>
        </CardFooter>
      </Card>
    </AuthLayout>
  );
};

export const ResetPasswordTemplate = ({ layout = 'centered' }: Omit<AuthTemplateProps, 'showSocialAuth'>) => {
  if (layout === 'split') {
    return (
      <AuthLayout layout="split">
        <div className="w-full">
          <div className="mb-8">
            <h2 className="text-3xl font-bold tracking-tight text-on-surface mb-2">Reset Password</h2>
            <p className="text-on-surface-variant">We'll send you an email with a link to reset your password.</p>
          </div>
          <ResetPasswordForm />
          <div className="flex justify-center mt-8">
            <a href="#" className="text-sm font-bold text-primary hover:underline">
              Back to login
            </a>
          </div>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout layout="centered">
      <Card className="w-full shadow-m3-elevation-2 border-0">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-2xl font-bold">Reset Password</CardTitle>
          <CardDescription>We'll send you an email with a link to reset your password.</CardDescription>
        </CardHeader>
        <CardContent>
          <ResetPasswordForm />
        </CardContent>
        <CardFooter className="flex justify-center border-t border-outline-variant pt-6">
          <a href="#" className="text-sm font-bold text-primary hover:underline">
            Back to login
          </a>
        </CardFooter>
      </Card>
    </AuthLayout>
  );
};
