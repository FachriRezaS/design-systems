import type { Meta, StoryObj } from '@storybook/react';
import { AuthLayout } from './AuthLayout';
import { LoginTemplate, RegisterTemplate, ResetPasswordTemplate, LoginForm, RegisterForm, ResetPasswordForm, SocialButtons, AuthDivider } from './AuthTemplates';
import { Card, CardContent } from '../Card';

const meta = {
  title: 'Templates/Auth',
  component: AuthLayout,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof AuthLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

// --- Full Templates ---

export const LoginCentered: Story = {
  render: () => <LoginTemplate layout="centered" showSocialAuth={true} />,
};

export const LoginSplit: Story = {
  render: () => <LoginTemplate layout="split" showSocialAuth={true} />,
};

export const LoginWithoutSocial: Story = {
  render: () => <LoginTemplate layout="centered" showSocialAuth={false} />,
};

export const Register: Story = {
  render: () => <RegisterTemplate layout="centered" showSocialAuth={true} />,
};

export const ResetPassword: Story = {
  render: () => <ResetPasswordTemplate layout="centered" />,
};

// --- Individual Atomic Components ---
// Wrapping them in a Card so they look good in Storybook

export const AtomicLoginForm: Story = {
  name: 'Component: Login Form',
  render: () => (
    <div className="p-8 max-w-sm mx-auto">
      <Card><CardContent className="pt-6"><LoginForm /></CardContent></Card>
    </div>
  ),
};

export const AtomicRegisterForm: Story = {
  name: 'Component: Register Form',
  render: () => (
    <div className="p-8 max-w-sm mx-auto">
      <Card><CardContent className="pt-6"><RegisterForm /></CardContent></Card>
    </div>
  ),
};

export const AtomicResetPasswordForm: Story = {
  name: 'Component: Reset Password Form',
  render: () => (
    <div className="p-8 max-w-sm mx-auto">
      <Card><CardContent className="pt-6"><ResetPasswordForm /></CardContent></Card>
    </div>
  ),
};

export const AtomicSocialButtons: Story = {
  name: 'Component: Social Buttons',
  render: () => (
    <div className="p-8 max-w-sm mx-auto bg-surface-container-lowest">
      <SocialButtons />
      <AuthDivider />
    </div>
  ),
};
