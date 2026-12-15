import { useState } from "react";
import type { iRequestOptions } from "../types";
import { useAuth } from "./useAuth";

export const useApi = <T,>() => {
  const { accessToken, logout } = useAuth();
  const [response, setResponse] = useState<T | null>(null);
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const resetStates = () => {
    setIsLoading(true);
    setError("");
    setResponse(null);
  };

  const apiRequest = async ({ endPoint, method = "GET", body, headers = {} }: iRequestOptions): Promise<T | null> => {
    resetStates();
    try {
      const url = import.meta.env.VITE_API_BASE_URL+ endPoint
      const options = {
        method,
        headers: {
          "Content-Type": "application/json",
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
          ...headers,
        },
        body: body ? JSON.stringify(body) : undefined,
      };
      const response = await fetch(url, options);
      if (response.status === 401 && accessToken) {
        logout();
        return null;
      }
      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        const message =
          errorData?.message ||
          errorData?.error ||
          (response.status === 401 ? "Invalid email or password" : `HTTP Error: ${response.status}`);
        throw new Error(message);
      }
      const data: T = await response.json();
      setResponse(data);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    apiRequest,
    response,
    error,
    isLoading
  }
};