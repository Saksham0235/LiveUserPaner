"use client";

import useSummary from "../hooks/useSummary";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import ReactMarkdown from "react-markdown";
import rehypeSanitize from "rehype-sanitize";

import {
  
    selectSelectedTaskId,
  selectTaskById,
} from "../store/selectors";
import { setSelectedTask } from "../store/taskSlice";

export default function TaskDrawer() {
  const dispatch = useAppDispatch();

  const id = useAppSelector(selectSelectedTaskId);
  const task = useAppSelector((state) =>
    selectTaskById(state, id ?? "")
  );
  const summary = useSummary(id);

  if (!task) return null;
  return (
    <div className="fixed text-black right-0 top-0 h-screen w-105 bg-white shadow-lg p-6 overflow-auto">
      <button
        onClick={() => dispatch(setSelectedTask(null))}
        className="mb-4 border px-3 py-1 rounded"
      >
        Close
      </button>

      <h2 className="text-xl font-bold">{task.title}</h2>

      <p>Status: {task.status}</p>

      <p>Type: {task.type}</p>

      <p>Assignee: {task.assignee?.name ?? "Unassigned"}</p>

      <div className="mt-6 border-t pt-4">
    <h3 className="font-semibold mb-2">Summary</h3>

    <ReactMarkdown rehypePlugins={[rehypeSanitize]}>
        {summary}
    </ReactMarkdown>
</div>
    </div>
  );
}