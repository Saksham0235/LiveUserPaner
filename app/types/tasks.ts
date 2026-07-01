export enum TaskStatus {
    TODO = "todo",
    IN_PROGRESS = "in_progress",
    DONE = "done",
    QA = "qa",
    BLOCKED = "blocked",
    UNKNOWN = "unknown",
  }
  
  export type TaskType =
    | "image"
    | "audio"
    | "text"
    | "unknown";
  
  export interface Assignee {
    id: string;
    name: string;
  }
  
  export interface RawTask {
    id: string;
    title: string;
    type: string;
    status: string;
    assignee: Assignee | null;
    annotationCount: number | string;
    updatedAt: number | string;
    meta: Record<string, unknown>;
  }
  
  export interface Task {
    id: string;
    title: string;
    type: TaskType;
    status: TaskStatus;
    assignee: Assignee | null;
    annotationCount: number;
    updatedAt: number;
    meta: Record<string, unknown>;
  }