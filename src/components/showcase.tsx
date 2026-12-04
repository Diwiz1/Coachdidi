"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { speakers2026 } from "@/lib/breathe";
import { catalogue, catalogueCategories, type CatalogueItem } from "@/lib/catalogue";
import { whatsappLink } from "@/lib/data";
import { useCart } from "./cart";

const ease = [0.16, 1, 0.3, 1] as const;

/* ───────── Hero visual ─────────
   Black-and-white portrait with a gold frame, a small card that cycles
   through real BREATHE Summit photos, and layers that drift with the mouse. */
const eventPhotos = [
  { src: "/img/events/breathe-2025-speaking.webp", alt: "Coach Diddi speaking at the BREATHE Summit 2025" },
  { src: "/img/events/breathe-2025-group.webp", alt: "Participants of the BREATHE Summit 2025 in a group photo" },
  { src: "/img/events/breathe-2025-award.webp", alt: "Coach Diddi presenting a gift at the BREATHE Summit 2025" },
  { src: "/img/events/breathe-2025-hall.webp", alt: "A full hall during a BREATHE Summit session" },
  { src: "/img/events/breathe-2025-leaders.webp", alt: "Coach Diddi with guest speakers at the BREATHE Summit 2025" },
];

export function HeroVisual() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 20 });
  const sy = useSpring(my, { stiffness: 80, damping: 20 });
  const backX = useTransform(sx, (v) => v * -10);
  const backY = useTransform(sy, (v) => v * -10);
  const frontX = useTransform(sx, (v) => v * 18);
  const frontY = useTransform(sy, (v) => v * 18);
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((n) => (n + 1) % eventPhotos.length), 3500);
    return () => clearInterval(t);
  }, [reduce]);

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={() => { mx.set(0); my.set(0); }} className="relative mx-auto w-full max-w-md lg:max-w-none">
      {/* Gold frame */}
      <motion.div style={{ x: backX, y: backY }} className="absolute inset-0" aria-hidden>
        <div className="pop-in absolute inset-0 translate-x-4 translate-y-4 rounded-[2.5rem] border border-gold/60 [--delay:600ms]" />
      </motion.div>

      {/* Portrait */}
      <motion.div style={{ x: backX, y: backY }} className="relative">
        <div data-reveal="wipe" className="relative aspect-[4/5]">
          <div className="wipe absolute inset-0 overflow-hidden rounded-[2.5rem] bg-n950">
            <Image
              src="/img/hero-bw.webp"
              alt="Black and white portrait of Coach Diddi smiling with her arms folded"
              fill
              priority
              sizes="(min-width: 1024px) 34rem, 90vw"
              className="kenburns object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-n950/70 to-transparent" aria-hidden />
          </div>
        </div>
      </motion.div>

      {/* Handwritten note */}
      <p data-reveal className="hand absolute -top-12 right-4 z-10 rotate-[4deg] text-3xl text-gold sm:-right-2">
        that&apos;s me!
        <svg className="ink-draw ml-1 inline h-10 w-12 align-top" viewBox="0 0 60 50" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
          <path d="M6 6 C 30 10, 44 22, 46 42" pathLength="1" />
          <path d="M36 34 L 46 44 L 54 32" pathLength="1" />
        </svg>
      </p>

      {/* Forbes chip */}
      <motion.div style={{ x: frontX, y: frontY }} className="absolute -right-3 top-10 z-10 sm:-right-8">
        <div className="pop-in flex items-center gap-3 rounded-2xl border border-white/60 bg-white/90 px-4 py-3 text-n900 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.45)] backdrop-blur-md [--delay:1000ms]">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-70" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold" />
        </span>
        <span className="text-sm">
          <span className="block font-medium">Forbes Coaches Council</span>
          <span className="text-n900/70">Official member since 2023</span>
        </span>
        </div>
      </motion.div>

      {/* Cycling event photo card */}
      <motion.div style={{ x: frontX, y: frontY }} className="absolute -bottom-10 -left-4 z-10 sm:-left-12">
      <figure className="pop-in w-48 rounded-[1.4rem] bg-white p-2 text-n900 shadow-[0_30px_60px_-25px_rgb(0_0_0/0.6)] [--delay:1300ms] sm:w-60">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1rem] bg-n100">
          <AnimatePresence initial={false}>
            <motion.div
              key={eventPhotos[i].src}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease }}
            >
              <Image src={eventPhotos[i].src} alt={eventPhotos[i].alt} fill sizes="15rem" className="object-cover" />
            </motion.div>
          </AnimatePresence>
        </div>
        <figcaption className="flex items-center justify-between gap-2 px-2 pb-1 pt-2 text-xs">
          <span className="font-medium">BREATHE Summit 2025</span>
          <span className="flex gap-1" aria-hidden>
            {eventPhotos.map((p, n) => (
              <span key={p.src} className={`h-1.5 rounded-full transition-all duration-500 ${n === i ? "w-4 bg-n900" : "w-1.5 bg-n900/25"}`} />
            ))}
          </span>
        </figcaption>
      </figure>
      </motion.div>

      {/* Signature */}
      <p data-reveal className="signature pointer-events-none absolute -bottom-14 right-4 z-10 rotate-[-6deg] text-7xl text-gold sm:text-8xl" aria-hidden>
        Diddi
      </p>
    </div>
  );
}

/* ───────── Programme catalogue ─────────
   Filter tabs with a sliding indicator, a grid that re-flows with layout
   animation, and a detail sheet with the full poster. */
const tabs = ["All", ...catalogueCategories] as const;
type Tab = (typeof tabs)[number];

export function ProgrammeCatalogue() {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState<Tab>("All");
  const [showAll, setShowAll] = useState(false);
  const [open, setOpen] = useState<CatalogueItem | null>(null);

  const filtered = tab === "All" ? catalogue : catalogue.filter((c) => c.category === tab);
  const limit = 8;
  const visible = showAll || tab !== "All" ? filtered : filtered.slice(0, limit);


  return (
    <div>
      <div role="tablist" aria-label="Programme categories" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {tabs.map((t) => {
          const count = t === "All" ? catalogue.length : catalogue.filter((c) => c.category === t).length;
          const active = tab === t;
          return (
            <button
              key={t}
              role="tab"
              aria-selected={active}
              onClick={() => { setTab(t); setShowAll(false); }}
              className={`relative isolate shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${active ? "border-transparent text-n950" : "border-ink/15 text-ink-soft hover:border-ink/40 hover:text-ink"}`}
            >
              {active && <motion.span layoutId="cat-pill" className="absolute inset-0 -z-10 rounded-full bg-gold" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              {t} <span className="opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {visible.map((c, n) => (
            <motion.li
              key={c.slug}
              layout
              initial={reduce ? false : { opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.5, ease, delay: reduce ? 0 : Math.min(n, 8) * 0.04 }}
            >
              <button onClick={() => setOpen(c)} className="group block w-full text-left" aria-haspopup="dialog">
                <div className="relative aspect-[707/1000] overflow-hidden rounded-[1.4rem] bg-bone-2 shadow-[0_20px_40px_-28px_rgb(0_0_0/0.6)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5">
                  <Image src={c.poster} alt={`${c.name} programme poster`} fill sizes="(min-width: 1024px) 18rem, (min-width: 768px) 30vw, 46vw" className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" />
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-n950/85 via-n950/10 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-n900">View details</span>
                  </div>
                  {c.format && <span className="absolute left-3 top-3 rounded-full bg-n950/70 px-2.5 py-1 text-[11px] text-white backdrop-blur">{c.format}</span>}
                </div>
                <p className="mt-3 text-xs text-ink-soft">{c.category}</p>
                <h3 className="mt-0.5 text-lg leading-tight transition-colors group-hover:text-signal sm:text-xl">{c.name}</h3>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {tab === "All" && filtered.length > limit && (
        <div className="mt-10 text-center">
          <button onClick={() => setShowAll((v) => !v)} className="press rounded-full border border-ink/20 px-6 py-3 text-sm font-medium transition-colors hover:border-ink">
            {showAll ? "Show fewer" : `Show all ${filtered.length} programmes`}
          </button>
        </div>
      )}

      <ProgrammeSheet item={open} onClose={() => setOpen(null)} />
    </div>
  );
}

/** Full-poster detail sheet shared by the carousel and the grid. */
export function ProgrammeSheet({ item, onClose }: { item: CatalogueItem | null; onClose: () => void }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [item, onClose]);

  return (
    <>
      
      <AnimatePresence>
        {item && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-end justify-center bg-n950/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onClose()}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={item.name}
              onClick={(e) => e.stopPropagation()}
              initial={{ y: 60, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.45, ease }}
              className="grid max-h-[92svh] w-full max-w-4xl overflow-y-auto rounded-t-[2rem] bg-n50 text-n900 sm:grid-cols-[1fr_1.1fr] sm:rounded-[2rem]"
            >
              <div className="relative aspect-[707/1000] bg-n100 sm:aspect-auto">
                <Image src={item.poster} alt={`${item.name} programme poster`} fill sizes="(min-width: 640px) 28rem, 100vw" className="object-contain" />
              </div>
              <div className="flex flex-col p-7 sm:p-9">
                <button onClick={() => onClose()} aria-label="Close" className="ml-auto grid h-10 w-10 place-items-center rounded-full border border-n900/15 transition-colors hover:bg-n900 hover:text-white">
                  <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M3 3l10 10M13 3 3 13" /></svg>
                </button>
                <p className="mt-2 text-sm text-[#a42a21]">{item.category}{item.format ? ` · ${item.format}` : ""}</p>
                <h3 className="mt-2 text-3xl sm:text-4xl">{item.name}</h3>
                <p className="hand mt-2 text-2xl text-[#9a6f22]">{item.tagline}</p>
                <p className="mt-4 text-n900/75">{item.summary}</p>
                {item.includes && (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {item.includes.map((x) => <li key={x} className="rounded-full border border-n900/15 px-3 py-1 text-sm">{x}</li>)}
                  </ul>
                )}
                <div className="mt-auto flex flex-wrap gap-3 pt-8">
                  <a
                    href={whatsappLink(`Hello Coach Diddi, I'd like to know more about ${item.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press rounded-full bg-n900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#c8372d]"
                  >
                    Enquire on WhatsApp
                  </a>
                  <Link href="/book?type=organisation" onClick={() => onClose()} className="press rounded-full border border-n900/20 px-5 py-3 text-sm font-medium transition-colors hover:border-n900">
                    Book a planning call
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ───────── Programme coverflow ─────────
   An auto-playing 3D carousel: the centre poster pops forward, the rest fan
   out behind it and the whole ring keeps turning. Pauses on hover, focus or
   while the detail sheet is open; swipe or use the arrows to move. */
export function ProgrammeCoverflow() {
  const reduce = useReducedMotion();
  const [cat, setCat] = useState<Tab>("All");
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState<CatalogueItem | null>(null);
  const items = cat === "All" ? catalogue : catalogue.filter((c) => c.category === cat);
  const n = items.length;
  const active = items[((index % n) + n) % n];
  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    if (reduce || paused || open || n < 2) return;
    const t = setTimeout(() => setIndex((i) => i + 1), 2800);
    return () => clearTimeout(t);
  }, [index, paused, open, reduce, n]);

  const go = (d: number) => setIndex((i) => i + d);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div role="tablist" aria-label="Programme categories" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
        {tabs.map((t) => {
          const on = cat === t;
          return (
            <button
              key={t}
              role="tab"
              aria-selected={on}
              onClick={() => { setCat(t); setIndex(0); }}
              className={`relative isolate shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${on ? "border-transparent text-n950" : "border-ink/15 text-ink-soft hover:border-ink/40 hover:text-ink"}`}
            >
              {on && <motion.span layoutId="flow-pill" className="absolute inset-0 -z-10 rounded-full bg-gold" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              {t}
            </button>
          );
        })}
      </div>

      {/* Stage */}
      <motion.div
        className="relative mt-10 h-[26rem] select-none [perspective:1600px] sm:h-[32rem] lg:h-[36rem]"
        drag={reduce ? false : "x"}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.15}
        onDragEnd={(_, info) => { if (info.offset.x < -60) go(1); else if (info.offset.x > 60) go(-1); }}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {/* Soft gold glow behind the centre poster */}
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/25 blur-[90px]" />
        {items.map((c, k) => {
          let off = k - (((index % n) + n) % n);
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const abs = Math.abs(off);
          const hidden = abs > 3;
          const isCenter = off === 0;
          return (
            <motion.button
              key={c.slug}
              type="button"
              aria-label={isCenter ? `${c.name}: view details` : `Show ${c.name}`}
              tabIndex={abs <= 1 ? 0 : -1}
              onClick={() => (isCenter ? setOpen(c) : setIndex((i) => i + off))}
              className="absolute left-1/2 top-1/2 aspect-[707/1000] w-[13rem] origin-center sm:w-[17rem] lg:w-[19rem]"
              style={{ zIndex: 50 - abs, pointerEvents: hidden ? "none" : "auto" }}
              initial={false}
              animate={{
                x: `${-50 + Math.sign(off) * (abs <= 1 ? abs * 72 : 72 + (abs - 1) * 52)}%`,
                y: "-50%",
                rotateY: off * -22,
                scale: isCenter ? 1.08 : 1 - abs * 0.1,
                opacity: hidden ? 0 : Math.max(0, 1 - abs * 0.18),
                filter: `blur(${isCenter ? 0 : Math.min(abs, 4) * 1.2}px) brightness(${isCenter ? 1 : Math.max(0.35, 1 - Math.min(abs, 4) * 0.18)})`,
              }}
              transition={{ type: "spring", stiffness: 140, damping: 22, mass: 0.9 }}
            >
              <span className={`relative block h-full w-full overflow-hidden rounded-[1.4rem] bg-n950 transition-shadow duration-500 ${isCenter ? "shadow-[0_40px_80px_-30px_rgb(0_0_0/0.85)] ring-2 ring-gold/80" : "shadow-[0_20px_40px_-25px_rgb(0_0_0/0.7)]"}`}>
                <Image src={c.poster} alt="" fill sizes="(min-width: 1024px) 19rem, 17rem" className="object-cover object-top" draggable={false} />
                {isCenter && (
                  <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                    className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-xs font-medium text-n900 shadow"
                  >
                    View details
                  </motion.span>
                )}
              </span>
            </motion.button>
          );
        })}
      </motion.div>

      {/* Caption for the centre programme */}
      <div className="mx-auto mt-6 flex max-w-3xl flex-col items-center text-center" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.slug}
            initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
            transition={{ duration: 0.4, ease }}
          >
            <p className="text-sm text-ink-soft">{active.category}{active.format ? ` · ${active.format}` : ""}</p>
            <h3 className="mt-1 text-3xl sm:text-4xl">{active.name}</h3>
            <p className="hand mt-1 text-2xl text-gold">{active.tagline}</p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 flex items-center gap-4">
          <button onClick={() => go(-1)} aria-label="Previous programme" className="grid h-12 w-12 place-items-center rounded-full border border-white/20 transition-colors hover:border-white hover:bg-white hover:text-n900">
            <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M10 3 5 8l5 5" /></svg>
          </button>
          <button onClick={() => setOpen(active)} className="press rounded-full bg-white px-6 py-3 text-sm font-medium text-n900 transition-colors hover:bg-gold">
            View programme
          </button>
          <button onClick={() => go(1)} aria-label="Next programme" className="grid h-12 w-12 place-items-center rounded-full border border-white/20 transition-colors hover:border-white hover:bg-white hover:text-n900">
            <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M6 3l5 5-5 5" /></svg>
          </button>
        </div>

        {/* Progress: which poster of how many, with a filling bar for the autoplay */}
        <div className="mt-6 flex items-center gap-3 text-xs text-ink-soft">
          <span className="tabular-nums">{String((((index % n) + n) % n) + 1).padStart(2, "0")}</span>
          <span className="relative h-px w-32 bg-white/15">
            <motion.span
              key={`${index}-${paused}-${!!open}`}
              className="absolute inset-y-0 left-0 bg-gold"
              initial={{ width: "0%" }}
              animate={{ width: paused || open || reduce ? "0%" : "100%" }}
              transition={{ duration: paused || open || reduce ? 0 : 2.8, ease: "linear" }}
            />
          </span>
          <span className="tabular-nums">{String(n).padStart(2, "0")}</span>
        </div>
      </div>

      <ProgrammeSheet item={open} onClose={close} />
    </div>
  );
}

/* ───────── BREATHE 2026 flyer stack ─────────
   The summit flyers fan out like a hand of prints; every few seconds the top
   one slides to the back so the stack keeps moving. Click a flyer to bring it up. */
const breatheFlyers = [
  { src: "/img/breathe-2026/flyer-speakers.webp", alt: "BREATHE Summit 2026 flyer listing all nine summit speakers" },
  { src: "/img/breathe-2026/flyer-programme.webp", alt: "BREATHE Summit 2026 flyer: Workplace Psychology, 7 November, Transcorp Hilton Abuja" },
  { src: "/img/breathe-2026/flyer-why-attend.webp", alt: "BREATHE Summit 2026 flyer: why attend and what you will gain" },
  { src: "/img/events/breathe-2026-flyer.webp", alt: "BREATHE Summit 2026 cover: Workplace Psychology, People, Performance and Well-being" },
];

export function FlyerStack() {
  const reduce = useReducedMotion();
  const [top, setTop] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = breatheFlyers.length;

  useEffect(() => {
    if (reduce || paused) return;
    const t = setTimeout(() => setTop((v) => (v + 1) % n), 3200);
    return () => clearTimeout(t);
  }, [top, paused, reduce, n]);

  return (
    <div className="relative mx-auto aspect-[707/1000] w-full max-w-[22rem]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {breatheFlyers.map((f, k) => {
        const depth = (k - top + n) % n; // 0 = front
        return (
          <motion.button
            key={f.src}
            type="button"
            onClick={() => setTop(k)}
            aria-label={depth === 0 ? f.alt : `Show flyer: ${f.alt}`}
            className="absolute inset-0 overflow-hidden rounded-[1.4rem] bg-n950 shadow-[0_40px_70px_-30px_rgb(0_0_0/0.8)]"
            style={{ zIndex: n - depth }}
            initial={false}
            animate={{
              rotate: depth === 0 ? -2 : [7, -9, 12][depth - 1] ?? 0,
              x: depth === 0 ? 0 : [56, -50, 20][depth - 1] ?? 0,
              y: depth === 0 ? 0 : [18, 30, 44][depth - 1] ?? 0,
              scale: 1 - depth * 0.06,
              filter: `brightness(${1 - depth * 0.2})`,
            }}
            transition={{ type: "spring", stiffness: 120, damping: 18 }}
          >
            <Image src={f.src} alt={f.alt} fill sizes="22rem" className="object-cover" />
          </motion.button>
        );
      })}
    </div>
  );
}

/* ───────── Coaching card deck shuffle ─────────
   A fanned hand of card decks; every few seconds the front deck flips to the
   back. The front deck's name, price and an "Add to basket" button update with it. */
export function DeckShuffle({ decks }: { decks: { id: string; name: string; image: string; price: number; note?: string; category: string }[] }) {
  const reduce = useReducedMotion();
  const { add } = useCart();
  const [front, setFront] = useState(0);
  const [paused, setPaused] = useState(false);
  const [added, setAdded] = useState<string | null>(null);
  const n = decks.length;
  const show = 5;

  useEffect(() => {
    if (reduce || paused) return;
    const t = setTimeout(() => setFront((v) => (v + 1) % n), 2600);
    return () => clearTimeout(t);
  }, [front, paused, reduce, n]);

  const d = decks[front];
  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="flex flex-col items-center">
      <div className="relative h-[24rem] w-full max-w-[30rem] [perspective:1400px] sm:h-[28rem]">
        <div aria-hidden className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/30 blur-[80px]" />
        {decks.map((c, k) => {
          const depth = (k - front + n) % n;
          if (depth >= show && depth !== n - 1) return null;
          const leaving = depth === n - 1; // just shuffled to the back
          const fan = depth === 0 ? 0 : depth % 2 ? depth : -depth;
          return (
            <motion.button
              key={c.id}
              type="button"
              onClick={() => setFront(k)}
              aria-label={depth === 0 ? c.name : `Show ${c.name}`}
              tabIndex={depth === 0 ? 0 : -1}
              className="absolute inset-0 m-auto aspect-[730/1024] h-fit w-[11.5rem] origin-bottom sm:w-[14rem]"
              style={{ zIndex: leaving ? 0 : show - depth }}
              initial={false}
              animate={
                leaving
                  ? { x: 0, y: -60, rotate: -24, scale: 0.8, opacity: 0 }
                  : {
                      x: fan * 34,
                      y: depth * 10,
                      rotate: fan * 6,
                      scale: depth === 0 ? 1.06 : 1 - depth * 0.05,
                      opacity: 1,
                    }
              }
              transition={{ type: "spring", stiffness: 150, damping: 19 }}
            >
              <span className={`relative block h-full w-full overflow-hidden rounded-2xl bg-white ${depth === 0 ? "shadow-[0_40px_70px_-25px_rgb(11_21_48/0.75)] ring-2 ring-gold" : "shadow-[0_20px_40px_-25px_rgb(11_21_48/0.6)]"}`}>
                <Image src={c.image} alt="" fill sizes="14rem" className="object-cover" />
              </span>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-6 min-h-[8.5rem] text-center" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div key={d.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease }}>
            <p className="text-sm text-ink-soft">{d.category === "Book" ? "Book" : `Card deck · for ${d.category.toLowerCase()}`}</p>
            <h3 className="mt-1 text-3xl">{d.name}</h3>
            <p className="mt-1 font-heading text-2xl text-signal">₦{d.price.toLocaleString("en-NG")}</p>
          </motion.div>
        </AnimatePresence>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => { add(d.id); setAdded(d.id); setTimeout(() => setAdded(null), 1800); }}
            className="press rounded-full bg-n900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-signal"
          >
            {added === d.id ? "Added to basket ✓" : "Add to basket"}
          </button>
          <Link href="/shop" className="nudge inline-flex items-center gap-2 text-sm font-medium">
            <span className="link-sweep">See all decks</span>
            <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg>
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ───────── BREATHE speaker spotlight ─────────
   One speaker at a time in a large portrait that cross-fades every few
   seconds, with a row of all the speakers' faces underneath (the current one
   ringed in gold). Hover pauses; click a face to jump to that speaker. */
export function SpeakerSpotlight() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = speakers2026.length;

  useEffect(() => {
    if (reduce || paused) return;
    const t = setTimeout(() => setI((v) => (v + 1) % n), 2800);
    return () => clearTimeout(t);
  }, [i, paused, reduce, n]);

  const sp = speakers2026[i];
  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="relative mx-auto w-full max-w-md">
      <div aria-hidden className="absolute inset-8 rounded-full bg-gold/25 blur-[90px]" />
      <div className="relative aspect-square overflow-hidden rounded-[2.5rem] bg-n950 ring-1 ring-white/10">
        <AnimatePresence initial={false}>
          <motion.div
            key={sp.img}
            className="absolute inset-0"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.12 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease }}
          >
            <Image src={`/img/breathe-2026/${sp.img}.webp`} alt={sp.name} fill sizes="28rem" className="object-cover" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-n950/95 via-n950/50 to-transparent" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 p-6" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div key={sp.img} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4, ease }}>
              {"tag" in sp && sp.tag && <span className="mb-2 inline-block rounded-full bg-gold px-2.5 py-0.5 text-[11px] font-medium text-n950">{sp.tag}</span>}
              <p className="font-heading text-2xl leading-tight text-white sm:text-3xl">{sp.name}</p>
              <p className="mt-1 text-sm text-white/75">{sp.role}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <span className="absolute right-5 top-5 rounded-full bg-n950/60 px-3 py-1 text-xs tabular-nums text-white backdrop-blur">
          {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </span>
      </div>

      <ul className="relative mt-5 flex justify-center -space-x-2" aria-label="All BREATHE 2026 speakers">
        {speakers2026.map((s, k) => (
          <li key={s.img}>
            <button
              onClick={() => setI(k)}
              aria-label={`Show ${s.name}`}
              aria-current={k === i}
              className={`relative block h-11 w-11 overflow-hidden rounded-full border-2 transition-all duration-300 hover:z-10 hover:-translate-y-1 ${k === i ? "z-10 -translate-y-1.5 scale-110 border-gold" : "border-n800"}`}
            >
              <Image src={`/img/breathe-2026/${s.img}.webp`} alt="" fill sizes="44px" className="object-cover" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ───────── Rotating credentials ─────────
   One credential at a time, rolling up out of a mask every few seconds. */
const credentialLines = [
  "Forbes Coaches Council member",
  "NLP Master Practitioner",
  "Mental Health First Aider (MHFA England)",
  "CMD Certified Trainer",
  "Host of Mind Matters on 105.5 FM",
  "Convener, BREATHE Summit",
];

export function CredentialTicker() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % credentialLines.length), 2400);
    return () => clearInterval(t);
  }, [reduce]);
  return (
    <Link href="/about" className="group flex min-w-0 flex-1 items-center gap-3 text-sm sm:text-base">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold text-n950" aria-hidden>
        <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8.5l3 3 7-7" /></svg>
      </span>
      <span className="relative block h-6 min-w-[12rem] max-w-md flex-1 overflow-hidden" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={i}
            className="absolute inset-0 truncate"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.5, ease }}
          >
            {credentialLines[i]}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="link-sweep hidden shrink-0 text-sm text-gold sm:inline">All credentials</span>
    </Link>
  );
}

/** Add-to-basket button with a short "added" confirmation. */
export function AddToBasket({ id, label = "Add to basket", className = "" }: { id: string; label?: string; className?: string }) {
  const { add } = useCart();
  const [done, setDone] = useState(false);
  return (
    <button
      onClick={() => { add(id); setDone(true); setTimeout(() => setDone(false), 1800); }}
      className={`press rounded-full px-7 py-3.5 text-[0.95rem] font-medium transition-colors ${className}`}
    >
      {done ? "Added to basket ✓" : label}
    </button>
  );
}
