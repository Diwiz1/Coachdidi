"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * Mobile-only (<768px) bar fixed to the bottom of the screen.
 * Shows once the hero buttons (#hero-actions) have scrolled out of view upwards,
 * and hides as soon as the final CTA (#final-cta) reaches the screen. Because
 * the footer comes after the final CTA, the bar is never over the footer.
 */
export function MobileBookBar() {
  const reduce = useReducedMotion();
  const [pastHero, setPastHero] = useState(false);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero-actions");
    const cta = document.getElementById("final-cta");
    if (!hero || !cta) return;

    // Read positions on scroll (throttled to one check per frame). Works for
    // jumps in either direction, e.g. from the footer straight back up.
    let frame = 0;
    const check = () => {
      frame = 0;
      // Past the hero buttons = they have scrolled up out of view.
      setPastHero(hero.getBoundingClientRect().bottom < 0);
      // At the end = the final CTA has reached the screen (the footer follows it).
      setAtEnd(cta.getBoundingClientRect().top < window.innerHeight);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const show = pastHero && !atEnd;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-paper/95 px-4 pt-3 shadow-[0_-12px_30px_-18px_rgb(0_0_0/0.35)] backdrop-blur-md md:hidden"
          style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
          initial={reduce ? { opacity: 0 } : { y: "100%" }}
          animate={reduce ? { opacity: 1 } : { y: 0 }}
          exit={reduce ? { opacity: 0 } : { y: "100%" }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center gap-3">
            <p className="min-w-0 flex-1 text-sm leading-tight text-ink-soft">
              <span className="block font-semibold text-ink">Not sure where to start?</span>
              15 minutes with Coach Diddi
            </p>
            <Link href="/book?type=discovery" className="shrink-0 rounded-full bg-ink px-5 py-3 font-medium text-bone transition-colors hover:bg-signal">
              Book a free call
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
