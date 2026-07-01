"use client";

import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  selectSearch,
  selectStatusFilter,
  selectTypeFilter,
} from "../store/selectors";

import {
  setSearch,
  setStatusFilter,
  setTypeFilter,
} from "../store/taskSlice";

export default function Filters() {
  const dispatch = useAppDispatch();

  const search = useAppSelector(selectSearch);
  const status = useAppSelector(selectStatusFilter);
  const type = useAppSelector(selectTypeFilter);

  return (
    <div className="flex gap-4 mb-6">

      <input
        value={search}
        onChange={(e)=>dispatch(setSearch(e.target.value))}
        placeholder="Search..."
        className="border p-2 rounded"
      />

      <select
        value={status}
        onChange={(e)=>dispatch(setStatusFilter(e.target.value))}
        className="border p-2 rounded"
      >
        <option value="all">All Status</option>
        <option value="todo">Todo</option>
        <option value="in_progress">In Progress</option>
        <option value="done">Done</option>
        <option value="qa">QA</option>
        <option value="blocked">Blocked</option>
      </select>

      <select
        value={type}
        onChange={(e)=>dispatch(setTypeFilter(e.target.value))}
        className="border p-2 rounded"
      >
        <option value="all">All Types</option>
        <option value="image">Image</option>
        <option value="audio">Audio</option>
        <option value="text">Text</option>
        <option value="unknown">Unknown</option>
      </select>

    </div>
  );
}