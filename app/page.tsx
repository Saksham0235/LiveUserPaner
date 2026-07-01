"use client";

import TaskDrawer from "./components/DrawerTask";
import Filters from "./components/Filters";
import Pagination from "./components/Pagination";
import TaskTable from "./components/TableTasks";
import useTaskFeed from "./hooks/useTaskFeed";
import useTasks from "./hooks/useTasks";
import { useAppSelector } from "./store/hooks";
import { selectCurrentPage, selectPageSize } from "./store/selectors";

export default function Home() {
  const page = useAppSelector(selectCurrentPage);
  const pageSize = useAppSelector(selectPageSize);
  useTasks(page,pageSize)
  useTaskFeed();

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-6">Annotation Console</h1>
      <Filters/>
    <TaskTable />
    <Pagination />
    <TaskDrawer/>
    </main>
  );
}