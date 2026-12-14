import { useState } from "react";

interface iRequestOptions {
  url: string;
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  headers?: Record<string, string>;
};

export const useApi = <T,>() => {
  const [response, setResponse] = useState<T | null>(null);
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const resetStates = () => {
    setIsLoading(true);
    setError("");
    setResponse(null);
  };

  const apiRequest = async ({ url, method = "GET", body, headers = {} }: iRequestOptions): Promise<T | null> => {
    resetStates();
    try {
      const options = {
        method,
        headers: {
          "Content-Type": "application/json",
          ...headers,
        },
        body: body ? JSON.stringify(body) : undefined,
      }
      const response = await fetch(url, options);
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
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