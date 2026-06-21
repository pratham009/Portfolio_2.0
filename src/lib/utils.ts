import { clsx, type ClassValue } from "clsx";

/**
 * cn — merges class names, filtering out falsy values.
 * Used in place of manual template-string concatenation for
 * conditional classes (e.g. active nav states, expanded panels).
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
