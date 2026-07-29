'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import AuthForm, { type AuthFormValues } from '@/components/AuthForm';

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();

  const handleSubmit = async ({ name, email, password }: AuthFormValues) => {
    await register(name, email, password);
    router.push('/dashboard');
  };

  return <AuthForm mode="register" onSubmit={handleSubmit} />;
}
