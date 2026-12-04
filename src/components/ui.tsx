"use client";

import Link from "next/link";
import { tone } from "@/lib/tone";
import { useEffect, useRef } from "react";

type Variant = "primary" | "dark" | "ghost" | "light" | "outline-light" | "sun";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-bone hover:bg-signal",
  dark: "bg-ink text-bone hover:bg-signal",
  ghost: "border border-ink/25 text-ink hover:border-ink",
  light: "bg-bone text-ink hover:bg-white",
  "outline-light": "border border-bone/40 text-bone hover:border-bone",
  sun: "bg-signal text-white hover:bg-signal-deep",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  external,
  arrow = true,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  arrow?: boolean;
}) {
  const cls = `nudge press inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[0.95rem] font-medium transition-colors duration-200 ${variants[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && <Arrow />}
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
  ) : (
    <Link href={href} className={cls}>{inner}</Link>
  );
}

export function Arrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  );
}

/** Section label + headline, used at the top of most sections. */
export function SectionHead({
  label,
  title,
  intro,
  tone = "light",
  className = "",
}: {
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={className}>
      <p data-reveal className={`eyebrow ${tone === "dark" ? "text-bone/60" : "text-signal"}`}>{label}</p>
      <h2 data-reveal="mask" className="mt-5 max-w-3xl text-4xl sm:text-5xl lg:text-6xl">
        <span className="mask-line"><span>{title}</span></span>
      </h2>
      {intro && <p data-reveal style={{ "--i": 2 } as React.CSSProperties} className={`mt-5 max-w-xl text-lg ${tone === "dark" ? "text-bone/75" : "text-ink-soft"}`}>{intro}</p>}
    </div>
  );
}

/**
 * Counts up once when it scrolls into view. The final number is rendered on
 * the server; the animation is only a client-side enhancement.
 */
export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return;
    el.textContent = `0${suffix}`;
    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 1400);
          el.textContent = `${Math.round((1 - Math.pow(1 - t, 3)) * to)}${suffix}`;
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -80px 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = `${to}${suffix}`;
    };
  }, [to, suffix]);

  return (
    <span className="tabular-nums">
      <span className="sr-only">{to}{suffix}</span>
      <span ref={ref} aria-hidden="true">{to}{suffix}</span>
    </span>
  );
}

/** Inner-page banner: a full-bleed ink block with a huge headline. */
export function PageIntro({
  title,
  label,
  children,
}: {
  title: React.ReactNode;
  label?: string;
  children?: React.ReactNode;
  tone?: string;
}) {
  return (
    <>
      <section className="tone-navy spotlight relative overflow-hidden pb-16 pt-36 lg:pb-20 lg:pt-48">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          {label && <p data-reveal className="eyebrow text-sun">{label}</p>}
          <h1 data-reveal="mask" className="mt-5 max-w-4xl text-5xl sm:text-6xl lg:text-7xl">
            <span className="mask-line"><span>{title}</span></span>
          </h1>
          {children && <div data-reveal className="mt-6 max-w-xl text-lg text-ink-soft">{children}</div>}
        </div>
      </section>
      <Fade from={tone.navy} to={tone.mist} />
    </>
  );
}

/** Soft gradient band that melts one section's colour into the next. */
export function Fade({ from, to }: { from: string; to: string }) {
  return <div aria-hidden className="fade" style={{ background: `linear-gradient(to bottom, ${from}, ${to})` }} />;
}

