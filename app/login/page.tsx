'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import AuthForm, { type AuthFormValues } from '@/components/AuthForm';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async ({ email, password }: AuthFormValues) => {
    await login(email, password);
    router.push('/dashboard');
  };

  return <AuthForm mode="login" onSubmit={handleSubmit} />;
}
