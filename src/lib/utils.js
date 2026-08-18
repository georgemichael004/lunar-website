import { clsx } from "clsx";

/**
 * Merges class names cleanly using clsx.
 */
export function cn(...inputs) {
  return clsx(inputs);
}
