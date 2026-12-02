import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Merge conditional class names cleanly with Tailwind v4 conflict resolution. */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
