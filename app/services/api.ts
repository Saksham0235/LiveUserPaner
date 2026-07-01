const API_URL = process.env.NEXT_PUBLIC_API_URL

export async function getTasks(page = 1, pageSize = 20) {
    console.log(API_URL,'from API_URL')
  const response = await fetch(
    `${API_URL}/api/tasks?page=${page}&pageSize=${pageSize}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch tasks");
  }

  return response.json();
}

export async function getTask(id: string) {
  const response = await fetch(`${API_URL}/api/tasks/${id}`);

  if (!response.ok) {
    throw new Error("Task not found");
  }

  return response.json();
}