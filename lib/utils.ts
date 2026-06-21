// lib/utils.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Convex mutations throw `Error` (or something error-like) — this narrows an
// `unknown` catch binding to a safe, displayable string without resorting to `any`.
export function errorMessage(
  e: unknown,
  fallback = "Something went wrong",
): string {
  if (e instanceof Error) return e.message;
  if (typeof e === "string") return e;
  return fallback;
}
