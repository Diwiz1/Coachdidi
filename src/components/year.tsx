"use client";

import { useNow } from "@/lib/use-now";

// Keeps the copyright year current without a server-side clock read.
export function Year() {
  const now = useNow();
  return <span>{now?.getFullYear() ?? ""}</span>;
}
