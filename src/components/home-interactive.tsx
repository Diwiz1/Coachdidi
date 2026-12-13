"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Service, Testimonial } from "@/lib/data";
import type { Programme } from "@/lib/programmes";

/* ───────── Testimonial carousel ─────────
   One quote at a time, auto-advances every 7s with a progress line.
   Pauses on hover/focus; no auto-advance under reduced motion. */
export function QuoteCarousel({ items }: { items: Testimonial[] }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const DURATION = 7000;

  useEffect(() => {
    if (reduce || paused) return;
    const t = setTimeout(() => setI((n) => (n + 1) % items.length), DURATION);
    return () => clearTimeout(t);
  }, [i, paused, reduce, items.length]);

  const t = items[i];
  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="relative min-h-[22rem] sm:min-h-[18rem]" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.figure
            key={t.id}
            initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <blockquote className="max-w-5xl font-heading text-3xl leading-snug sm:text-4xl lg:text-[2.6rem]">“{t.quote}”</blockquote>
            <figcaption className="mt-8 flex items-center gap-4 text-ink-soft">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-sm font-medium text-ink">{t.initials}</span>
              {t.role}
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <div className="mt-12 flex items-center justify-between gap-6">
        <div className="flex flex-1 gap-2" role="tablist" aria-label="Testimonials">
          {items.map((x, n) => (
            <button
              key={x.id}
              role="tab"
              aria-selected={n === i}
              aria-label={`Testimonial ${n + 1}`}
              onClick={() => setI(n)}
              className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/15"
            >
              {n < i && <span className="absolute inset-0 bg-white/60" />}
              {n === i && (
                <motion.span
                  key={`${i}-${paused}`}
                  className="absolute inset-y-0 left-0 bg-signal"
                  initial={{ width: reduce ? "100%" : "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: reduce || paused ? 0 : DURATION / 1000, ease: "linear" }}
                />
              )}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          {[
            { label: "Previous testimonial", d: "M10 3 5 8l5 5", go: () => setI((n) => (n - 1 + items.length) % items.length) },
            { label: "Next testimonial", d: "M6 3l5 5-5 5", go: () => setI((n) => (n + 1) % items.length) },
          ].map((b) => (
            <button key={b.label} onClick={b.go} aria-label={b.label} className="grid h-12 w-12 place-items-center rounded-full border border-white/20 transition-colors hover:border-white hover:bg-white hover:text-n900">
              <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d={b.d} />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ───────── Expanding service panels ─────────
   Desktop: three tall photo panels; the active one stretches open (flex-grow)
   and reveals its details, the others collapse to slim strips with a vertical
   title. Hover, focus or click activates. Mobile: the same panels stack and
   open like an accordion. */
export function ServicePanels({ items, images }: { items: Service[]; images: string[] }) {
  const [active, setActive] = useState(0);
  return (
    <ul data-reveal className="mt-16 flex h-auto flex-col gap-3 lg:h-[38rem] lg:flex-row">
      {items.map((s, i) => {
        const open = i === active;
        return (
          <li
            key={s.slug}
            onMouseEnter={() => setActive(i)}
            className={`group relative overflow-hidden rounded-[2rem] bg-n950 text-white transition-[flex-grow,height] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] lg:h-full lg:min-w-[6.5rem] ${
              open ? "h-[34rem] lg:flex-[3.2_1_0%]" : "h-28 lg:flex-[1_1_0%]"
            }`}
          >
            <Image
              src={images[i]}
              alt={s.imageAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={`object-cover object-top transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? "scale-100" : "scale-110"}`}
            />
            <div className={`absolute inset-0 transition-colors duration-700 ${open ? "bg-[linear-gradient(to_top,#0b1530_0%,#0b1530f5_38%,#0b1530b8_58%,#0b153000_82%)]" : "bg-n950/70"}`} />

            <button
              type="button"
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              aria-expanded={open}
              aria-controls={`panel-${s.slug}`}
              className="absolute inset-0 z-10 cursor-pointer text-left"
            >
              <span className="sr-only">{s.title}</span>
            </button>

            {/* Number + audience, always visible */}
            <div className="pointer-events-none absolute left-6 right-6 top-6 z-20 flex items-center justify-between text-sm lg:left-7 lg:top-7">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-white/30 bg-n950/50 backdrop-blur-sm">0{i + 1}</span>
              <span className={`rounded-full bg-n950/60 px-3 py-1 backdrop-blur-md transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`}>{s.audience}</span>
            </div>

            {/* Collapsed: title (vertical on desktop) */}
            <h3
              aria-hidden={open}
              className={`pointer-events-none absolute z-20 font-display text-2xl transition-opacity duration-300 max-lg:bottom-auto max-lg:left-20 max-lg:top-8 lg:bottom-8 lg:left-1/2 lg:-translate-x-1/2 lg:rotate-180 lg:whitespace-nowrap lg:[writing-mode:vertical-rl] ${
                open ? "opacity-0" : "opacity-100 delay-300"
              }`}
            >
              {s.title}
            </h3>

            {/* Expanded content */}
            <div
              id={`panel-${s.slug}`}
              className={`absolute inset-x-0 bottom-0 z-20 p-6 transition-all duration-500 lg:p-10 ${
                open ? "translate-y-0 opacity-100 delay-300" : "pointer-events-none translate-y-6 opacity-0"
              }`}
            >
              <h3 className="max-w-lg text-4xl [text-shadow:0_2px_18px_rgb(11_21_48/0.6)] lg:text-5xl">{s.title}</h3>
              <p className="mt-4 max-w-lg text-white/90">{s.body}</p>
              <ul className="mt-6 flex max-w-xl flex-wrap gap-2">
                {s.points.slice(0, 3).map((p) => (
                  <li key={p} className="rounded-full border border-white/25 bg-n950/40 px-3 py-1 text-sm text-white backdrop-blur-sm">{p}</li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  href={`/book?type=${s.book.type}`}
                  tabIndex={open ? 0 : -1}
                  className="nudge press relative z-30 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[0.95rem] font-medium text-n900 transition-colors hover:bg-signal hover:text-white"
                >
                  {s.book.label}
                  <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg>
                </Link>
                <Link href={`/services#${s.slug}`} tabIndex={open ? 0 : -1} className="relative z-30 text-sm text-white/80 underline-offset-4 hover:text-white hover:underline">
                  Learn more
                </Link>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/* ───────── Horizontal scroll gallery ─────────
   On large screens the section pins and vertical scrolling moves the cards
   sideways. On small screens (or reduced motion) it is a normal swipe row. */
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function ProgrammeScroller({ items, children }: { items: Programme[]; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [distance, setDistance] = useState(0);
  const [pinned, setPinned] = useState(false);

  useIsoLayoutEffect(() => {
    const measure = () => {
      const wide = window.matchMedia("(min-width: 1024px)").matches && !reduce;
      setPinned(wide);
      if (track.current) setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [reduce]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={section} style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined} className="tone-navy relative">
      <div className={pinned ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden" : "py-24"}>
        {children}
        <motion.ul
          ref={track}
          style={pinned ? { x } : undefined}
          className={`mt-14 flex gap-8 px-4 sm:px-6 lg:px-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] ${pinned ? "w-max" : "snap-x snap-mandatory overflow-x-auto pb-6"}`}
        >
          {items.map((p, n) => (
            <li key={p.slug} className="w-[78vw] max-w-[22rem] shrink-0 snap-start">
              <Link href={p.cta.href} className="zoom-img group block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-bone-2">
                  <Image src={p.image} alt={p.imageAlt} fill sizes="22rem" className={p.imageFit === "contain" ? "object-contain p-4" : "object-cover object-top"} />
                  <span className="absolute left-4 top-4 rounded-full bg-bone/90 px-3 py-1 text-xs font-medium backdrop-blur">{String(n + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-5 text-sm text-ink-soft">{p.kicker}</p>
                <h3 className="mt-1 text-2xl transition-colors group-hover:text-signal">{p.name}</h3>
                <p className="mt-2 line-clamp-2 text-ink-soft">{p.summary}</p>
              </Link>
            </li>
          ))}
        </motion.ul>
        {pinned && (
          <div className="mx-auto mt-12 w-full max-w-7xl px-10">
            <div className="h-px bg-ink/10">
              <motion.div style={{ width: bar }} className="h-px bg-signal" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
