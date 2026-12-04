"use client";

import Image from "next/image";
import { useNow } from "@/lib/use-now";
import { events, whatsappLink } from "@/lib/data";
import { downloadIcs, formatLagos } from "@/lib/time";
import { OnAir } from "./on-air";

export function EventsList() {
  const now = useNow();

  const isUpcoming = (e: (typeof events)[number]) => e.tba || (!e.past && !!e.start && now != null && new Date(e.end ?? e.start) >= now);
  const upcoming = events.filter(isUpcoming);
  const past = events.filter((e) => !isUpcoming(e));

  return (
    <>
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <h2 className="text-3xl font-medium sm:text-4xl">Coming up</h2>
          <ul className="mt-8 border-t border-ink/15">
            {upcoming.map((e) => (
              <li key={e.id} className="grid gap-4 border-b border-ink/15 py-8 sm:grid-cols-[10rem_1fr_auto] sm:items-center sm:gap-10">
                <div className="font-display">
                  {e.start ? (
                    <>
                      <span className="block text-5xl font-semibold text-navy">{formatLagos(new Date(e.start), { day: "numeric" })}</span>
                      <span className="text-ink-soft">{formatLagos(new Date(e.start), { month: "long", year: "numeric" })}</span>
                    </>
                  ) : (
                    <span className="inline-block rounded-full bg-mint/20 px-3 py-1 text-sm font-medium">Date to be announced</span>
                  )}
                </div>
                <div>
                  <h3 className="text-2xl font-medium sm:text-3xl">{e.title}</h3>
                  <p className="mt-1 text-ink-soft">{e.summary}</p>
                  <p className="mt-1 font-display text-sm text-navy">{e.location}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {e.start ? (
                    <button
                      onClick={() => downloadIcs({ title: e.title, start: new Date(e.start!), end: new Date(e.end ?? e.start!), location: e.location, description: e.summary })}
                      className="rounded-full border border-ink/20 px-5 py-2.5 font-display font-medium hover:bg-white"
                    >
                      Add to calendar
                    </button>
                  ) : null}
                  <a
                    href={whatsappLink(`Hello Coach Diddi, please keep me updated about ${e.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-terracotta px-5 py-2.5 font-display font-medium text-white hover:bg-terracotta-deep"
                  >
                    {e.tba ? "Tell me when it's announced" : "Reserve a place"}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-navy py-20 text-ivory lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <h2 className="mb-10 text-3xl font-medium text-ivory sm:text-4xl">Every week</h2>
          <OnAir variant="cards" />
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <h2 className="text-3xl font-medium sm:text-4xl">Highlights</h2>
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {past.map((e) => (
              <article key={e.id}>
                <div className="relative aspect-square overflow-hidden rounded-[22px] bg-ivory-deep">
                  {e.image ? (
                    <Image src={e.image} alt={e.title} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                  ) : (
                    <div className="grid h-full place-items-center bg-terracotta p-6 text-center font-display text-2xl font-semibold text-white">{e.title}</div>
                  )}
                </div>
                {e.start && <p className="mt-4 font-display text-sm text-ink-soft">{formatLagos(new Date(e.start), { day: "numeric", month: "long", year: "numeric" })}</p>}
                <h3 className={`${e.start ? "mt-1" : "mt-4"} text-xl font-medium`}>{e.title}</h3>
                <p className="mt-1 text-base text-ink-soft">{e.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
