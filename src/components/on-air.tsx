"use client";

import { AnimatePresence, motion } from "motion/react";
import { useNow } from "@/lib/use-now";
import { shows } from "@/lib/data";
import { downloadIcs, formatLagos, showStatus, untilLabel } from "@/lib/time";

/** Live status for the weekly radio show and Instagram Live, computed in Lagos time. */
export function OnAir({ variant = "strip", tone = "light" }: { variant?: "strip" | "cards"; tone?: "light" | "dark" }) {
  const now = useNow();

  const statuses = shows
    .map((s) => ({ show: s, st: now ? showStatus(s, now) : null }))
    .sort((a, b) => (a.st && b.st ? (a.st.live ? -1 : b.st.live ? 1 : a.st.msUntil - b.st.msUntil) : 0));

  if (variant === "strip") {
    const first = statuses[0];
    return (
      <div className="flex min-h-12 flex-wrap items-center gap-x-4 gap-y-1 font-display text-[0.95rem]" aria-live="polite">
        <AnimatePresence mode="wait">
          {first.st ? (
            <motion.p key={`${first.show.id}-${first.st.live}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-3">
              <LiveDot live={first.st.live} light={tone === "dark"} />
              {first.st.live ? (
                <span>
                  <strong className="font-semibold">On now:</strong> {first.show.title} on {first.show.where}
                  {first.show.link && (
                    <a href={first.show.link} target="_blank" rel="noopener noreferrer" className="ml-3 underline decoration-terracotta decoration-2 underline-offset-4 hover:text-terracotta-ink">
                      Join the live
                    </a>
                  )}
                </span>
              ) : (
                <span>
                  Next on air: <strong className="font-semibold">{first.show.title}</strong>, {first.show.where}, in {untilLabel(first.st.msUntil)}
                </span>
              )}
            </motion.p>
          ) : (
            <span className="h-6" />
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {statuses.map(({ show, st }) => (
        <article key={show.id} className={`relative overflow-hidden rounded-[28px] p-7 sm:p-9 ${st?.live ? "bg-terracotta text-white" : "bg-white/[0.06] text-ivory"}`}>
          <div className="flex items-center gap-3 font-display text-sm">
            <LiveDot live={!!st?.live} light />
            <span>{st?.live ? "Live now" : st ? `In ${untilLabel(st.msUntil)}` : " "}</span>
          </div>
          <h3 className="mt-5 text-3xl font-medium text-ivory sm:text-4xl">{show.title}</h3>
          <p className="mt-1 font-display text-ivory">
            {show.where}, {["Sundays", "Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays"][show.day]}{" "}
            {fmt(show.start)}–{fmt(show.end)}
          </p>
          <p className="mt-4 max-w-sm opacity-80">{show.blurb}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            {show.link && (
              <a href={show.link} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white px-5 py-2.5 font-display font-medium text-ink hover:bg-ivory-deep">
                {st?.live ? "Join the live" : "Follow on Instagram"}
              </a>
            )}
            {st && (
              <button
                onClick={() =>
                  downloadIcs({
                    title: `${show.title} (${show.where})`,
                    start: st.next,
                    end: st.endAt,
                    description: show.blurb,
                    location: show.where,
                    filename: `${show.id}.ics`,
                  })
                }
                className="rounded-full border border-white/30 px-5 py-2.5 font-display font-medium text-ivory hover:bg-white/10"
              >
                Add {formatLagos(st.next, { weekday: "short", day: "numeric", month: "short" })} to calendar
              </button>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

function fmt([h, m]: [number, number]) {
  const ampm = h >= 12 ? "pm" : "am";
  const hh = h % 12 || 12;
  return m ? `${hh}:${String(m).padStart(2, "0")}${ampm}` : `${hh}${ampm}`;
}

function LiveDot({ live, light }: { live: boolean; light?: boolean }) {
  return (
    <span className="relative flex h-2.5 w-2.5 shrink-0">
      {live && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-60" />}
      <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${live ? (light ? "bg-white" : "bg-terracotta") : light ? "bg-mint" : "bg-ink/30"}`} />
    </span>
  );
}
