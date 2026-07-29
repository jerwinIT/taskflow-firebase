'use client';

import { useEffect, useState } from 'react';
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';
import type { Task, NewTask, TaskUpdate } from '@/types/task';

interface UseTasksResult {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  addTask: (task: NewTask) => Promise<void>;
  updateTask: (id: string, updates: TaskUpdate) => Promise<void>;
  toggleTask: (id: string, done: boolean) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
}

// Tasks live in a top-level "tasks" collection, each stamped with the
// owner's uid. Firestore security rules (see firestore.rules) enforce
// that a user can only read/write documents where ownerId == their uid,
// so this scoping is defense-in-depth, not the only line of defense.
export function useTasks(): UseTasksResult {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user || !db) {
      setTasks([]);
      setLoading(false);
      return;
    }

    const q = query(
      collection(db, 'tasks'),
      where('ownerId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setTasks(
          snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Task)
        );
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [user]);

  const addTask = async ({ title, notes, priority }: NewTask) => {
    if (!user || !db) return;
    await addDoc(collection(db, 'tasks'), {
      ownerId: user.uid,
      title,
      notes: notes || '',
      priority: priority || 'normal',
      done: false,
      createdAt: serverTimestamp(),
    });
  };

  const updateTask = async (id: string, updates: TaskUpdate) => {
    if (!db) return;
    await updateDoc(doc(db, 'tasks', id), updates);
  };

  const toggleTask = async (id: string, done: boolean) => {
    if (!db) return;
    await updateDoc(doc(db, 'tasks', id), { done: !done });
  };

  const deleteTask = async (id: string) => {
    if (!db) return;
    await deleteDoc(doc(db, 'tasks', id));
  };

  return { tasks, loading, error, addTask, updateTask, toggleTask, deleteTask };
}
