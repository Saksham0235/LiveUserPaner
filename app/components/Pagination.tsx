"use client";


import { useAppDispatch, useAppSelector } from "../store/hooks";
import { selectCurrentPage, selectPageSize, selectTotal } from "../store/selectors";
import { setCurrentPage } from "../store/taskSlice";


export default function Pagination() {
  const dispatch = useAppDispatch();

  const currentPage = useAppSelector(selectCurrentPage);
  const pageSize = useAppSelector(selectPageSize);
  const total = useAppSelector(selectTotal);

  const totalPages = Math.ceil(total / pageSize);

  return (
    <div className="flex items-center justify-center gap-3 mt-6">
      <button
        disabled={currentPage === 1}
        onClick={() => dispatch(setCurrentPage(currentPage - 1))}
        className="border px-4 py-2 rounded disabled:opacity-50"
      >
        Previous
      </button>

      <span>
        {currentPage} / {totalPages}
      </span>

      <button
        disabled={currentPage === totalPages}
        onClick={() => dispatch(setCurrentPage(currentPage + 1))}
        className="border px-4 py-2 rounded disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}