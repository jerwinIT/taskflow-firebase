'use client';

import { useMemo, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useTasks } from '@/lib/useTasks';
import ProtectedRoute from '@/components/ProtectedRoute';
import TaskForm from '@/components/TaskForm';
import TaskItem from '@/components/TaskItem';
import type { TaskFilter } from '@/types/task';
import TaskFlowLogo from '@/components/TaskFlowLogo';

function DashboardContent() {
  const { user, logout } = useAuth();
  const { tasks, loading, addTask, updateTask, toggleTask, deleteTask } = useTasks();
  const [filter, setFilter] = useState<TaskFilter>('open');

  const visibleTasks = useMemo(() => {
    if (filter === 'open') return tasks.filter((t) => !t.done);
    if (filter === 'done') return tasks.filter((t) => t.done);
    return tasks;
  }, [tasks, filter]);

  const doneCount = tasks.filter((t) => t.done).length;
  const fillPct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-3xl px-6">
        <header className="flex items-center justify-between py-8">
          <div className="space-y-2">
            <div>
              <p className="text-2xl font-semibold tracking-tight text-ink">
                Welcome back
                {user?.displayName && (
                  <span className="text-flow">, {user.displayName}</span>
                )}
              </p>

              <p className="text-sm text-ink/60">
                {user?.email}
              </p>
            </div>
          </div>
          <button onClick={logout} className="btn-ghost text-sm">
            Log out
          </button>
        </header>
        <section className="mb-6">
          <TaskForm onAdd={addTask} />
        </section>

        <section className="flex items-center justify-between mb-4">
          <div className="flex gap-1 text-sm">
            {(['open', 'done', 'all'] as TaskFilter[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded capitalize transition-colors ${
                  filter === f ? 'bg-ink text-paper' : 'text-ink/50 hover:text-ink'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <p className="text-xs font-mono text-ink/50">
            {doneCount}/{tasks.length} done · {fillPct}%
          </p>
        </section>

        {loading ? (
          <p className="text-sm text-ink/40 py-12 text-center">Loading your tasks…</p>
        ) : visibleTasks.length === 0 ? (
          <EmptyState filter={filter} hasAnyTasks={tasks.length > 0} />
        ) : (
          <div
            className="current-track pl-6"
            style={{ '--fill': `${fillPct}%` } as React.CSSProperties}
          >
            <ul className="space-y-2 pb-16">
              {visibleTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={toggleTask}
                  onUpdate={updateTask}
                  onDelete={deleteTask}
                />
              ))}
            </ul>
          </div>
        )}
      </div>
    </main>
  );
}

function EmptyState({ filter, hasAnyTasks }: { filter: TaskFilter; hasAnyTasks: boolean }) {
  const message =
    filter === 'done'
      ? 'Nothing finished yet. Check off a task to see it here.'
      : filter === 'open' && hasAnyTasks
      ? 'Everything is done. Nice work.'
      : 'Your list is empty. Add the first task above.';

  return (
    <div className="border border-dashed border-line rounded px-6 py-16 text-center">
      <p className="text-sm text-ink/50">{message}</p>
    </div>
  );
}

export default function Dashboard() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}
