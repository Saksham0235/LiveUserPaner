import {
  createSlice,
  createEntityAdapter,
  PayloadAction,
} from "@reduxjs/toolkit";
import { Task } from "../types/tasks";

export type SetTasksPayload = {
  items: Task[];
  page: number;
  total: number;
  pageSize: number;
};

export const tasksAdapter = createEntityAdapter<Task>({
  sortComparer: (a, b) => b.updatedAt - a.updatedAt,
});

const initialState = tasksAdapter.getInitialState({
  loading: false,
  error: null as string | null,
  currentPage: 1,
  pageSize: 20,
  total: 0,
  selectedTaskId: null as string | null,
  search: "",
statusFilter: "all",
typeFilter: "all",
});

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },

    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },

    setTasks(state, action: PayloadAction<SetTasksPayload>) {
      const { items, page, total, pageSize } = action.payload;

      tasksAdapter.setAll(state, items);

      state.currentPage = page;
      state.total = total;
      state.pageSize = pageSize;
    },
    setCurrentPage(state, action: PayloadAction<number>) {
      state.currentPage = action.payload;
    },
    incrementAnnotation(
        state,
        action: PayloadAction<string>
      ) {
        const task = state.entities[action.payload];
      
        if (!task) return;
      
        tasksAdapter.upsertOne(state, {
          ...task,
          annotationCount: task.annotationCount + 1,
          updatedAt: Date.now(),
        });
      },
      setSelectedTask(
        state,
        action: PayloadAction<string | null>
      ) {
        state.selectedTaskId = action.payload;
      },
      updateTask(
        state,
        action: PayloadAction<Partial<Task> & { id: string }>
      ) {
        const existing = state.entities[action.payload.id];
      
        if (!existing) return;
      
        tasksAdapter.upsertOne(state, {
          ...existing,
          ...action.payload,
        });
      },
      setSearch(state, action: PayloadAction<string>) {
        state.search = action.payload;
      },
      
      setStatusFilter(state, action: PayloadAction<string>) {
        state.statusFilter = action.payload;
      },
      
      setTypeFilter(state, action: PayloadAction<string>) {
        state.typeFilter = action.payload;
      },
  },
});

export const { setLoading, setError,setStatusFilter,setTypeFilter, setTasks,setSearch, updateTask,setCurrentPage,incrementAnnotation,setSelectedTask } = taskSlice.actions;

export default taskSlice.reducer;
