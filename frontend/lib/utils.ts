import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// Fungsi helper untuk menggabungkan Tailwind class secara aman
// Penggunaan: className={cn('base-class', conditional && 'extra-class')}
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
