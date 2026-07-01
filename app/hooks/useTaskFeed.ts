import { useEffect } from "react";
import { useAppDispatch } from "../store/hooks";
import {
  updateTask,
  incrementAnnotation,
} from "../store/taskSlice";
import { normalizeStatus } from "../utils/normalize";

export default function useTaskFeed() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    let socket: WebSocket;
    let reconnectTimer: NodeJS.Timeout;

    function connect() {
      socket = new WebSocket("ws://localhost:4000/ws");

      socket.onopen = () => {
        console.log("✅ WS Connected");
      };

      socket.onmessage = (event) => {
        const message = JSON.parse(event.data);

        switch (message.kind) {
          case "task.updated":
            dispatch(
              updateTask({
                id: message.payload.id,
                status: normalizeStatus(message.payload.status),
                updatedAt: Number(message.payload.updatedAt),
              })
            );
            break;

          case "task.assigned":
            dispatch(
              updateTask({
                id: message.payload.id,
                assignee: message.payload.assignee,
              })
            );
            break;

          case "annotation.created":
            dispatch(
              incrementAnnotation(message.payload.taskId)
            );
            break;
        }
      };

      socket.onclose = () => {
        console.log("Reconnecting...");
        reconnectTimer = setTimeout(connect, 3000);
      };
    }

    connect();

    return () => {
      socket?.close();
      clearTimeout(reconnectTimer);
    };
  }, [dispatch]);
}