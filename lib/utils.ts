import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const MONTHS: Record<string, string> = {
  JAN: "01",
  FEB: "02",
  MAR: "03",
  APR: "04",
  MAY: "05",
  JUN: "06",
  JUL: "07",
  AUG: "08",
  SEP: "09",
  OCT: "10",
  NOV: "11",
  DEC: "12",
};

/**
 * Formats English month-day-year strings (e.g. "OCT 12, 2026") to agency dot format ("2026.10.12").
 */
export function formatDotDate(dateStr: string): string {
  const match = dateStr.trim().match(/^([A-Z]{3})\s+(\d{1,2}),\s+(\d{4})$/i);
  if (!match) return dateStr;
  const month = MONTHS[match[1].toUpperCase()] ?? "01";
  const day = match[2].padStart(2, "0");
  const year = match[3];
  return `${year}.${month}.${day}`;
}
