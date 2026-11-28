"use client";
import { useSyncExternalStore } from "react";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Dhaka",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
}

/** Live Dhaka time "HH:MM:SS". Returns null on the server and during hydration. */
export function useDhakaTime(): string | null {
  return useSyncExternalStore(
    subscribe,
    () => formatter.format(Date.now()),
    () => null,
  );
}
