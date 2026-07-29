'use client';

import { useState, type FormEvent } from 'react';
import type { NewTask, Priority } from '@/types/task';

interface TaskFormProps {
  onAdd: (task: NewTask) => Promise<void> | void;
}

export default function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('normal');
  const [open, setOpen] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    await onAdd({ title: trimmed, priority });
    setTitle('');
    setPriority('normal');
    setOpen(false);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        className="field"
        placeholder="Add a task and press Enter…"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onFocus={() => setOpen(true)}
      />
      {open && (
        <select
          className="field w-32 flex-shrink-0"
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
        >
          <option value="low">Low</option>
          <option value="normal">Normal</option>
          <option value="high">High</option>
        </select>
      )}
      <button type="submit" className="btn-primary flex-shrink-0">
        Add
      </button>
    </form>
  );
}
