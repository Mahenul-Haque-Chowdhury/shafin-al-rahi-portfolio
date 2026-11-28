"use client";
import { useDhakaTime } from "@/hooks/useDhakaTime";

/** Fixed-width live clock. Placeholder on the server, so there is no hydration mismatch or shift. */
export function DhakaTime({ suffix = " GMT+6" }: { suffix?: string }) {
  const time = useDhakaTime();
  return (
    <time className="tabular-nums" suppressHydrationWarning>
      {time ?? "--:--:--"}
      {suffix}
    </time>
  );
}
