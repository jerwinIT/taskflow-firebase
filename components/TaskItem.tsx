'use client';

import { useState } from 'react';
import type { Task, TaskUpdate } from '@/types/task';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string, done: boolean) => void;
  onUpdate: (id: string, updates: TaskUpdate) => void;
  onDelete: (id: string) => void;
}

const PRIORITY_DOT: Record<Task['priority'], string> = {
  low: 'bg-line',
  normal: 'bg-flow-light',
  high: 'bg-rust',
};

export default function TaskItem({ task, onToggle, onUpdate, onDelete }: TaskItemProps) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [notes, setNotes] = useState(task.notes || '');

  const save = () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    onUpdate(task.id, { title: trimmed, notes });
    setEditing(false);
  };

  if (editing) {
    return (
      <li className="bg-panel border border-flow rounded px-4 py-3">
        <input
          className="field mb-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoFocus
        />
        <textarea
          className="field mb-3 resize-none"
          rows={2}
          placeholder="Notes (optional)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
        <div className="flex gap-2">
          <button className="btn-primary py-1.5 px-3 text-xs" onClick={save}>
            Save
          </button>
          <button
            className="btn-ghost py-1.5 px-3 text-xs"
            onClick={() => {
              setTitle(task.title);
              setNotes(task.notes || '');
              setEditing(false);
            }}
          >
            Cancel
          </button>
        </div>
      </li>
    );
  }

  return (
    <li className="group flex items-start gap-3 bg-panel border border-line rounded px-4 py-3 hover:border-flow/40 transition-colors">
      <button
        onClick={() => onToggle(task.id, task.done)}
        aria-label={task.done ? 'Mark as not done' : 'Mark as done'}
        className={`mt-0.5 h-4 w-4 rounded-full border flex-shrink-0 transition-colors ${
          task.done ? 'bg-flow border-flow' : 'border-line hover:border-flow'
        }`}
      />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className={`h-1.5 w-1.5 rounded-full flex-shrink-0 ${PRIORITY_DOT[task.priority] || PRIORITY_DOT.normal}`} />
          <p className={`text-sm truncate ${task.done ? 'text-ink/40 line-through' : 'text-ink/85'}`}>
            {task.title}
          </p>
        </div>
        {task.notes && (
          <p className="text-xs text-ink/50 mt-1 leading-relaxed">{task.notes}</p>
        )}
      </div>

      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
        <button
          onClick={() => setEditing(true)}
          className="text-xs text-ink/50 hover:text-flow px-2 py-1"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="text-xs text-ink/50 hover:text-rust px-2 py-1"
        >
          Delete
        </button>
      </div>
    </li>
  );
}
