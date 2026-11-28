"use client";
import { useMediaQuery } from "./useMediaQuery";

/**
 * True only for a hovering, fine pointer (mouse or trackpad). False on the server, during
 * hydration and on touch devices, so pointer-only UI is never rendered there at all.
 */
export function useFinePointer(): boolean {
  return useMediaQuery("(hover: hover) and (pointer: fine)");
}
