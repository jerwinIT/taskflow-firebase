export type Priority = "low" | "normal" | "high";

export interface Task {
  id: string;
  ownerId: string;
  title: string;
  notes?: string;
  priority: Priority;
  done: boolean;
  // Firestore serverTimestamp() resolves to a Firestore Timestamp once
  // read back, but is null for an instant on the client right after an
  // optimistic write, before the server value round-trips.
  createdAt: { seconds: number; nanoseconds: number } | null;
}

export type NewTask = Pick<Task, "title" | "priority"> & {
  notes?: string;
};

export type TaskUpdate = Partial<
  Pick<Task, "title" | "notes" | "priority" | "done">
>;

export type TaskFilter = "open" | "done" | "all";
