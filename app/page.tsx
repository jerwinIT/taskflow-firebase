'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import TaskFlowLogo from "@/components/TaskFlowLogo";

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.replace('/dashboard');
    }
  }, [loading, user, router]);

  return (
    <main className="min-h-screen flex flex-col">
      <div className="mx-auto w-full max-w-5xl px-6 flex-1 flex flex-col">
        <header className="flex items-center justify-between py-8">
          <TaskFlowLogo />
          <nav className="flex items-center gap-3 text-sm">
            <Link href="/login" className="text-ink/70 hover:text-ink transition-colors">
              Log in
            </Link>
            <Link href="/register" className="btn-primary">
              Get started
            </Link>
          </nav>
        </header>

        <section className="flex-1 grid md:grid-cols-[1.1fr_0.9fr] gap-12 items-center py-12">
          <div>
            <p className="label text-flow">Eyebrow — a private list, not a project plan</p>
            <h1 className="font-display text-5xl md:text-6xl leading-[1.05] mb-6">
              Move your work
              <br />
              <span className="italic">downstream.</span>
            </h1>
            <p className="text-ink/70 text-lg max-w-md mb-8 leading-relaxed">
              TaskFlow is a small, private list. Write down what needs doing, check it off
              when it&apos;s done, and watch the current fill in as you go.
            </p>
            <div className="flex items-center gap-4">
              <Link href="/register" className="btn-primary px-6 py-3">
                Create your list
              </Link>
              <Link href="/login" className="btn-ghost px-6 py-3">
                I already have one
              </Link>
            </div>
          </div>

          <div
            className="current-track pl-6"
            style={{ '--fill': '62%' } as React.CSSProperties}
          >
            <ul className="space-y-3">
              <DemoTask label="Draft the quarterly outline" done />
              <DemoTask label="Reply to the Bristol team" done />
              <DemoTask label="Book the venue walkthrough" done />
              <DemoTask label="Sketch onboarding flow" />
              <DemoTask label="Read the feedback doc" />
            </ul>
          </div>
        </section>

        <footer className="py-8 text-xs text-ink/40 border-t border-line">
          Built with Next.js, Firestore, and Firebase Authentication.
        </footer>
      </div>
    </main>
  );
}

function DemoTask({ label, done }: { label: string; done?: boolean }) {
  return (
    <li className="flex items-center gap-3 bg-panel border border-line rounded px-4 py-3">
      <span
        className={`h-4 w-4 rounded-full border flex-shrink-0 ${
          done ? 'bg-flow border-flow' : 'border-line'
        }`}
      />
      <span className={`text-sm ${done ? 'text-ink/40 line-through' : 'text-ink/80'}`}>
        {label}
      </span>
    </li>
  );
}
