import { useEffect } from "react";
import { useAppDispatch } from "../store/hooks";
import { setError, setLoading, setTasks, SetTasksPayload } from "../store/taskSlice";
import { getTasks } from "../services/api";
import { normalizeTask } from "../utils/normalize";
import { getCachedTasks, saveTasks } from "../src/utils/cache";



export default function useTasks(page:number , pageSize:number ) {
  const dispatch = useAppDispatch();
  
  useEffect(() => {
      const loadTasks = async () => {
        const cached = await getCachedTasks<SetTasksPayload>();
        if (cached) {
          console.log(cached,'from cached')
            dispatch(setTasks(cached));
          }
      dispatch(setLoading(true));

      try {
        const data = await getTasks(page, pageSize);

        dispatch(
          setTasks({
            ...data,
            items: data.items.map(normalizeTask),
          })
        );
        await saveTasks({
            ...data,
            items: data.items.map(normalizeTask),
          });
      } catch (error) {
        dispatch(setError("Failed to fetch tasks"));
      } finally {
        dispatch(setLoading(false));
      }
    };

    loadTasks();
  }, [dispatch, page, pageSize]);
}