import { useEffect, useRef } from "react";
import { useAuth } from "./useAuth";
import { io, Socket } from "socket.io-client";

export const useSocket = () => {
  const { accessToken } = useAuth();
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    if (!accessToken) return;

    const socketUrl = new URL(import.meta.env.VITE_API_BASE_URL).origin;

    const socket = io(socketUrl, {
      transports: ["websocket"],
      auth: {
        token: accessToken
      }
    });
    socketRef.current = socket;

    socket.on("connect", () => {
      console.log("socket: connected:", socket.id);
    });

    socket.on("connect_error", (err) => {
      console.error("socket: connection error:", err.message);
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [accessToken]);
};