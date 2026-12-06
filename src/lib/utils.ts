import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Bring a freshly computed result into view on short phone screens. */
export function revealResult(el: HTMLElement | null) {
  if (!el) return
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  el.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" })
}
