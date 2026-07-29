'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import type { AuthError } from 'firebase/auth';
import TaskFlowLogo from "@/components/TaskFlowLogo";

export interface AuthFormValues {
  name: string;
  email: string;
  password: string;
}

interface AuthFormProps {
  mode: 'login' | 'register';
  onSubmit: (values: AuthFormValues) => Promise<void>;
}

export default function AuthForm({ mode, onSubmit }: AuthFormProps) {
  const isRegister = mode === 'register';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await onSubmit({ name, email, password });
    } catch (err) {
      setError(friendlyError((err as AuthError).code));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <TaskFlowLogo className="mx-auto mb-6" />

        <div className="bg-panel border border-line rounded p-8">
          <h1 className="font-display text-2xl mb-1">
            {isRegister ? 'Create your list' : 'Welcome back'}
          </h1>
          <p className="text-sm text-ink/60 mb-6">
            {isRegister
              ? 'Takes about ten seconds.'
              : 'Log in to pick up where you left off.'}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <div>
                <label className="label" htmlFor="name">Name</label>
                <input
                  id="name"
                  className="field"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ada Lovelace"
                  autoComplete="name"
                />
              </div>
            )}
            <div>
              <label className="label" htmlFor="email">Email</label>
              <input
                id="email"
                className="field"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>
            <div>
              <label className="label" htmlFor="password">Password</label>
              <input
                id="password"
                className="field"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                autoComplete={isRegister ? 'new-password' : 'current-password'}
              />
            </div>

            {error && (
              <p className="text-sm text-rust bg-rust/10 border border-rust/30 rounded px-3 py-2">
                {error}
              </p>
            )}

            <button type="submit" className="btn-primary w-full py-2.5" disabled={busy}>
              {busy ? 'Please wait…' : isRegister ? 'Create account' : 'Log in'}
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-ink/60 mt-6">
          {isRegister ? (
            <>Already have a list? <Link href="/login" className="text-flow font-medium">Log in</Link></>
          ) : (
            <>New here? <Link href="/register" className="text-flow font-medium">Create an account</Link></>
          )}
        </p>
      </div>
    </div>
  );
}

function friendlyError(code: string | undefined): string {
  switch (code) {
    case 'auth/email-already-in-use':
      return 'That email already has an account. Try logging in instead.';
    case 'auth/invalid-email':
      return 'That email address doesn\u2019t look right.';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Email or password is incorrect.';
    default:
      return 'Something went wrong. Please try again.';
  }
}
