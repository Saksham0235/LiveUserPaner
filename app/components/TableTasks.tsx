"use client";

import { useAppDispatch, useAppSelector } from "../store/hooks";
import { selectAllTasks, selectLoading,selectError, selectSearch, selectStatusFilter, selectTypeFilter } from "../store/selectors";
import { setSelectedTask } from "../store/taskSlice";
import SkeletonTable from "./Skeleton";



export default function TaskTable() {
    const allTasks = useAppSelector(selectAllTasks);

    const search = useAppSelector(selectSearch);
    const status = useAppSelector(selectStatusFilter);
    const type = useAppSelector(selectTypeFilter);
    const dispatch = useAppDispatch();
    const loading = useAppSelector(selectLoading);
    const error = useAppSelector(selectError);
    
    const tasks = allTasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase());
    
      const matchesStatus =
        status === "all" || task.status === status;
    
      const matchesType =
        type === "all" || task.type === type;
    
      return matchesSearch && matchesStatus && matchesType;
    });


    if (loading) {
      return <SkeletonTable />;
    }
    
    if (error) {
      return <p>{error}</p>;
    }
    
    if (tasks.length === 0) {
      return <p>No tasks found.</p>;
    }
 
  return (
    <table className="w-full border-collapse border">
      <thead>
        <tr>
          <th className="border p-2">Title</th>
          <th className="border p-2">Type</th>
          <th className="border p-2">Status</th>
          <th className="border p-2">Assignee</th>
          <th className="border p-2">Annotations</th>
          <th className="border p-2">Updated</th>
        </tr>
      </thead>

      <tbody>
        {tasks.map((task) => (
          <tr 
          className="cursor-pointer hover:bg-gray-100 hover:text-black"
          onClick={() => dispatch(setSelectedTask(task.id))} key={task.id}>
            <td className="border p-2">{task.title}</td>
            <td className="border p-2">{task.type}</td>
            <td className="border p-2">{task.status}</td>
            <td className="border p-2">
              {task.assignee?.name ?? "Unassigned"}
            </td>
            <td className="border p-2">{task.annotationCount}</td>
            <td className="border p-2">
              {new Date(task.updatedAt).toLocaleString()}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}