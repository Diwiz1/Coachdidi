"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { naira, productAlt, products } from "@/lib/data";
import { useCart } from "./cart";

const ACCENTS = ["#b1282a", "#6b1c1f", "#e05c5c", "#8e1c1e", "#6b1c1f", "#e05c5c"]; // her palette: brick red, maroon (lifted), coral (glows on the navy stage)
const INTERVAL = 3800;

/** 3D coverflow of her card decks and book. Auto-rotates, swipes, drags. */
export function ProductShowcase() {
  const reduce = useReducedMotion();
  const { add, lastAdded, setOpen } = useCart();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = products.length;
  const p = products[i];
  const accent = ACCENTS[i % ACCENTS.length];
  const added = lastAdded === p.id;

  const go = (d: number) => setI((x) => (x + d + n) % n);

  useEffect(() => {
    if (paused || reduce) return;
    const id = setTimeout(() => go(1), INTERVAL);
    return () => clearTimeout(id);
  });

  const offset = (k: number) => {
    let o = k - i;
    if (o > n / 2) o -= n;
    if (o < -n / 2) o += n;
    return o;
  };

  return (
    <section
      className="relative isolate overflow-hidden bg-navy-deep py-20 text-ivory lg:py-28"
      aria-roledescription="carousel"
      aria-label="Shop Coach Diddi's card decks and book"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <motion.div
        className="absolute left-1/2 top-[42%] -z-10 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px]"
        animate={{ backgroundColor: accent, opacity: 0.55 }}
        transition={{ duration: 1 }}
        aria-hidden
      />
      <p className="pointer-events-none absolute inset-x-0 top-24 -z-10 select-none text-center font-serif text-[18vw] italic leading-none text-ivory/[0.05] lg:text-[13rem]" aria-hidden>
        the collection
      </p>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold tracking-wide text-mint">The Diddi collection</p>
            <h2 className="mt-2 max-w-xl text-5xl font-medium sm:text-6xl">
              Coaching you can <span className="italic">hold in your hands</span>
            </h2>
          </div>
          <Link href="#all-products" className="shrink-0 font-semibold text-ivory underline decoration-mint decoration-2 underline-offset-[6px]">
            Browse all {n} products
          </Link>
        </div>
      </div>

      {/* Stage */}
      <motion.div
        className="relative mx-auto mt-14 h-[25rem] max-w-6xl touch-pan-y [perspective:1600px] sm:h-[30rem]"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.15}
        onDragEnd={(_, info) => {
          if (info.offset.x < -50) go(1);
          else if (info.offset.x > 50) go(-1);
        }}
      >
        {products.map((x, k) => {
          const o = offset(k);
          const abs = Math.abs(o);
          if (abs > 3) return null;
          const active = o === 0;
          return (
            <motion.button
              key={x.id}
              onClick={() => (active ? null : go(o))}
              tabIndex={active ? 0 : -1}
              aria-hidden={!active}
              className="absolute left-1/2 top-1/2 w-48 sm:w-64"
              style={{ zIndex: 10 - abs }}
              initial={false}
              animate={{
                x: `${o * (abs === 1 ? 72 : 62) - 50}%`,
                y: "-50%",
                rotateY: o * -32,
                scale: active ? 1 : 1 - abs * 0.14,
                opacity: abs === 3 ? 0 : 1 - abs * 0.18,
                filter: active ? "blur(0px)" : `blur(${abs * 1.2}px)`,
              }}
              transition={{ type: "spring", stiffness: 140, damping: 22 }}
            >
              <motion.div
                animate={active && !reduce ? { y: [0, -10, 0] } : { y: 0 }}
                transition={active ? { duration: 4, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}
                className="relative aspect-[3/4] overflow-hidden rounded-[18px] bg-white shadow-[0_40px_70px_-20px_rgb(0_0_0/0.7)] ring-1 ring-white/10"
              >
                <Image src={x.image} alt={active ? productAlt(x) : ""} fill sizes="(min-width: 640px) 16rem, 12rem" className="object-cover" draggable={false} />
                {x.price > 0 && (
                  <span className="absolute bottom-2.5 left-2.5 rounded-full bg-ink/85 px-3 py-1 text-xs font-semibold text-ivory backdrop-blur-sm">
                    {naira(x.price)}
                  </span>
                )}
                {active && !reduce && (
                  <motion.span
                    key={`sheen-${i}`}
                    className="absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                    initial={{ left: "-60%" }}
                    animate={{ left: "130%" }}
                    transition={{ duration: 1.1, delay: 0.35, ease: "easeInOut" }}
                    aria-hidden
                  />
                )}
              </motion.div>
            </motion.button>
          );
        })}

        <button onClick={() => go(-1)} className="absolute left-2 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/80 shadow-md backdrop-blur hover:bg-white sm:left-6" aria-label="Previous product">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 6l-6 6 6 6" /></svg>
        </button>
        <button onClick={() => go(1)} className="absolute right-2 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/80 shadow-md backdrop-blur hover:bg-white sm:right-6" aria-label="Next product">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 6l6 6-6 6" /></svg>
        </button>
      </motion.div>

      {/* Details */}
      <div className="mx-auto mt-6 max-w-xl px-4 text-center">
        <AnimatePresence mode="wait">
          <motion.div key={p.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }} aria-live="polite">
            <p className="text-sm font-semibold text-mint">
              {p.category === "Book" ? "Book by Coach Diddi" : `Coaching card deck, ${p.category.toLowerCase()}`}
            </p>
            <h3 className="mt-2 text-4xl font-medium">{p.name}</h3>
            {p.note && <p className="mt-2 text-ivory/70">{p.note}</p>}
          </motion.div>
        </AnimatePresence>
        <div className="mt-6 flex items-center justify-center gap-4">
          <span className="font-serif text-3xl tabular-nums">{naira(p.price)}</span>
          <button
            onClick={() => (added ? setOpen(true) : add(p.id))}
            className={`relative overflow-hidden rounded-full px-7 py-3.5 font-semibold text-white transition-colors ${added ? "bg-navy" : "bg-terracotta hover:bg-white hover:text-ink"}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={added ? "a" : "b"} className="block" initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }} transition={{ duration: 0.2 }}>
                {added ? "Added. View basket" : "Add to basket"}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
        <div className="mt-8 flex justify-center gap-1.5" aria-hidden>
          {products.map((x, k) => (
            <span key={x.id} className={`h-1.5 rounded-full transition-all duration-500 ${k === i ? "w-6 bg-mint" : "w-1.5 bg-white/25"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
