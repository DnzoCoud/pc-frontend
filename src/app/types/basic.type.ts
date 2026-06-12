import type { ReactNode } from "react";

export interface ComponentChild {
  children: ReactNode
}

export interface ApiError {
  message: string | string[];
  error: string;
  statusCode: number;
}