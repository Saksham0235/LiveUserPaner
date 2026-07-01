import { TaskStatus,TaskType,RawTask,Task } from "../types/tasks";

export function normalizeStatus(status: string): TaskStatus {
    const normalizedStatus = status.toLowerCase();
  
    switch (normalizedStatus) {
      case "todo":
        return TaskStatus.TODO;
  
      case "inprogress":
      case "in_progress":
        return TaskStatus.IN_PROGRESS;
  
      case "done":
        return TaskStatus.DONE;
  
      case "qa":
        return TaskStatus.QA;
  
      case "blocked":
        return TaskStatus.BLOCKED;
  
      default:
        return TaskStatus.UNKNOWN;
    }
  }

  export function normalizeType(type: string): TaskType {
    const normalizedType = type.toLowerCase();
  
    switch (normalizedType) {
      case "image":
      case "audio":
      case "text":
        return normalizedType as TaskType;
  
      default:
        return "unknown";
    }
  }


  export function normalizeTimestamp(
    value: string | number
  ): number {
    if (typeof value === "number") {
      return value;
    }
  
    return new Date(value).getTime();
  }

  export function normalizeCount(
    value: string | number
  ): number {
    const count = Number(value);

    return Number.isNaN(count) ? 0 : count;
  }
  export function normalizeTask(raw: RawTask): Task {
    return {
      id: raw.id,
      title: raw.title,
      type: normalizeType(raw.type),
      status: normalizeStatus(raw.status),
      assignee: raw.assignee,
      annotationCount: normalizeCount(raw.annotationCount),
      updatedAt: normalizeTimestamp(raw.updatedAt),
      meta: raw.meta,
    };
  }