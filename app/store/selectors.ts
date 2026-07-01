import { RootState } from "./store";
import { tasksAdapter } from "./taskSlice";

const taskSelectors = tasksAdapter.getSelectors(
  (state: RootState) => state.tasks
);

export const selectAllTasks = taskSelectors.selectAll;
export const selectTaskById = taskSelectors.selectById;
export const selectTaskEntities = taskSelectors.selectEntities;

export const selectLoading = (state: RootState) =>
  state.tasks.loading;

export const selectError = (state: RootState) =>
  state.tasks.error;

export const selectCurrentPage = (state: RootState) =>
  state.tasks.currentPage;

export const selectPageSize = (state: RootState) =>
  state.tasks.pageSize;

export const selectTotal = (state: RootState) =>
  state.tasks.total;
export const selectSelectedTaskId = (state: RootState) =>
  state.tasks.selectedTaskId;

export const selectSearch = (state: RootState) =>
  state.tasks.search;

export const selectStatusFilter = (state: RootState) =>
  state.tasks.statusFilter;

export const selectTypeFilter = (state: RootState) =>
  state.tasks.typeFilter;
