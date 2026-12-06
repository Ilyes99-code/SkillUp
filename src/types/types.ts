// src/types/types.ts

// A resource (book / course) coming from the Open Library API
export interface Resource {
  id: string;            // Open Library work id, e.g. "OL1643770W"
  title: string;
  author: string;
  category: string;      // first subject of the work
  year: number | null;
  coverUrl: string;      // "" when there is no cover
  pages: number | null;
  language: string;
  publisher: string;
}

// Extra fields shown only on the detail page
export interface ResourceDetails extends Resource {
  description: string;
  subjects: string[];
}

export type TaskStatus = "in_progress" | "done";

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;     // "YYYY-MM-DD"
  subject: string;
  status: TaskStatus;
}

// What the form produces; id and status are added by App
export type NewTask = Omit<Task, "id" | "status">;
