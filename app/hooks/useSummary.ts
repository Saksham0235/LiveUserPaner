import { useEffect, useState } from "react";

export default function useSummary(taskId: string | null) {
  const [summary, setSummary] = useState("");

  useEffect(() => {
    if (!taskId) return;

    setSummary("");

    const eventSource = new EventSource(
      `http://localhost:4000/api/tasks/${taskId}/summary`
    );

    eventSource.onmessage = (event) => {
      const chunk = JSON.parse(event.data);

      setSummary((prev) => prev + chunk);
    };

    eventSource.addEventListener("done", () => {
      eventSource.close();
    });

    return () => {
      eventSource.close();
    };
  }, [taskId]);

  return summary;
}