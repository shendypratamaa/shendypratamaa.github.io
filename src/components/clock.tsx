"use client";

import { useSyncExternalStore } from "react";

/** The current minute. Null while the page is rendered ahead of time. */
function useMinute() {
  return useSyncExternalStore(
    (onChange) => {
      const timer = setInterval(onChange, 1000);
      return () => clearInterval(timer);
    },
    () => Math.floor(Date.now() / 60_000),
    () => null,
  );
}

function offsetMinutes(date: Date, timeZone: string) {
  const inZone = new Date(date.toLocaleString("en-US", { timeZone }));
  const inUtc = new Date(date.toLocaleString("en-US", { timeZone: "UTC" }));
  return Math.round((inZone.getTime() - inUtc.getTime()) / 60_000);
}

function describeDifference(minutes: number) {
  if (minutes === 0) return "same time as you";
  const hours = Number((Math.abs(minutes) / 60).toFixed(2));
  return `${hours}h ${minutes > 0 ? "ahead of" : "behind"} you`;
}

export function LocalTime({ timeZone }: { timeZone: string }) {
  const minute = useMinute();
  if (minute === null) return <span>UTC+7</span>;

  const now = new Date(minute * 60_000);
  const difference = offsetMinutes(now, timeZone) + now.getTimezoneOffset();
  return (
    <span>
      {now.toLocaleTimeString("en-US", { timeZone, hour: "2-digit", minute: "2-digit" })}{" "}
      <span className="text-muted-foreground">
        {"// "}
        {describeDifference(difference)}
      </span>
    </span>
  );
}

export function Greeting() {
  const minute = useMinute();
  if (minute === null) return "Hello";

  const hour = new Date(minute * 60_000).getHours();
  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 18) return "Good afternoon";
  return "Good evening";
}
