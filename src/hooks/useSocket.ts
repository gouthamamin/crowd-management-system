import { useEffect, useRef, useState } from "react";
import { useAuth } from "./useAuth";
import { io, Socket } from "socket.io-client";
import type { AlertEventPayload, LiveOccupancyPayload } from "../types";

export const useSocket = () => {
  const { accessToken } = useAuth();
  const socketRef = useRef<Socket | null>(null);
  const [alerts, setAlerts] = useState<AlertEventPayload[]>([]);
  const [liveOccupancy, setLiveOccupancy] = useState<LiveOccupancyPayload | null>(null);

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

    socket.on("disconnect", (reason) => {
      console.log("socket: disconnected:", reason);
    });

    socket.on("connect_error", (err) => {
      console.error("socket: connection error:", err.message);
    });

    socket.on("alert", (data: AlertEventPayload) => {
      // console.log("socket: alert:", data);
      setAlerts((prev) => [data, ...prev]);
    });

    socket.on("live_occupancy", (data: LiveOccupancyPayload) => {
      // console.log("socket: live_occupancy:", data);
      setLiveOccupancy(data);
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [accessToken]);

  return { alerts, liveOccupancy };
};