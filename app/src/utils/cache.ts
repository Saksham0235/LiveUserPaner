import localforage from "localforage";

const CACHE_KEY = "tasks-cache";

export async function saveTasks(data: any) {
  await localforage.setItem(CACHE_KEY, data);
}

export async function getCachedTasks<T>() {
  return localforage.getItem<T>(CACHE_KEY);
}