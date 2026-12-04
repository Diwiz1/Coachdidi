// Lagos is UTC+1 all year (no daylight saving), so we can work in
// "Lagos wall-clock" by shifting UTC by one hour.
const LAGOS_OFFSET_MS = 60 * 60 * 1000;

export type LagosNow = { day: number; minutes: number; date: Date };

export function lagosNow(now = new Date()): LagosNow {
  const shifted = new Date(now.getTime() + LAGOS_OFFSET_MS);
  return {
    day: shifted.getUTCDay(),
    minutes: shifted.getUTCHours() * 60 + shifted.getUTCMinutes(),
    date: now,
  };
}

/** Real Date for a Lagos-local wall clock time, `daysAhead` days from now. */
export function lagosDate(now: Date, daysAhead: number, hh: number, mm: number) {
  const shifted = new Date(now.getTime() + LAGOS_OFFSET_MS);
  const utc = Date.UTC(
    shifted.getUTCFullYear(),
    shifted.getUTCMonth(),
    shifted.getUTCDate() + daysAhead,
    hh,
    mm,
  );
  return new Date(utc - LAGOS_OFFSET_MS);
}

type Weekly = { day: number; start: [number, number]; end: [number, number] };

export function showStatus(show: Weekly, now = new Date()) {
  const { day, minutes } = lagosNow(now);
  const s = show.start[0] * 60 + show.start[1];
  const e = show.end[0] * 60 + show.end[1];
  const live = day === show.day && minutes >= s && minutes < e;
  let ahead = (show.day - day + 7) % 7;
  if (ahead === 0 && minutes >= s) ahead = 7;
  const next = live
    ? lagosDate(now, 0, show.start[0], show.start[1])
    : lagosDate(now, ahead, show.start[0], show.start[1]);
  const endAt = new Date(next.getTime() + (e - s) * 60000);
  return { live, next, endAt, msUntil: next.getTime() - now.getTime() };
}

export function untilLabel(ms: number) {
  const mins = Math.max(0, Math.round(ms / 60000));
  const d = Math.floor(mins / 1440);
  const h = Math.floor((mins % 1440) / 60);
  const m = mins % 60;
  if (d > 0) return `${d} day${d > 1 ? "s" : ""} ${h} hr`;
  if (h > 0) return `${h} hr ${m} min`;
  return `${m} min`;
}

export function formatLagos(d: Date, opts: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", ...opts }).format(d);
}

/** Build and download an .ics calendar file in the browser. */
export function downloadIcs(opts: {
  title: string;
  start: Date;
  end: Date;
  description?: string;
  location?: string;
  filename?: string;
}) {
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const esc = (s = "") => s.replace(/([,;])/g, "\\$1").replace(/\n/g, "\\n");
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Coaching with Diddi//EN",
    "BEGIN:VEVENT",
    `UID:${fmt(opts.start)}-${Math.random().toString(36).slice(2)}@coachingwithdiddi.com`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(opts.start)}`,
    `DTEND:${fmt(opts.end)}`,
    `SUMMARY:${esc(opts.title)}`,
    `DESCRIPTION:${esc(opts.description)}`,
    `LOCATION:${esc(opts.location)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const blob = new Blob([ics], { type: "text/calendar" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = opts.filename ?? "coach-diddi.ics";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
