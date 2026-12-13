"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Newsletter } from "./newsletter";

/*
  My Mind and Me pop-up
  ─────────────────────
  A few seconds after the site first loads (once per browser session), the
  newsletter invitation pops up. It is never shown to subscribers and stays
  quiet for 14 days after someone closes it.
*/
const NL_KEY = "cwd-nl-dismissed";
const WELCOME_KEY = "cwd-nl-shown-session";
const QUIET_DAYS = 14;

function newsletterBlocked() {
  try {
    if (localStorage.getItem("cwd-subscribed")) return true;
    const t = Number(localStorage.getItem(NL_KEY) ?? 0);
    return Date.now() - t < QUIET_DAYS * 864e5;
  } catch {
    return false;
  }
}
function shownThisSession() {
  try {
    return !!sessionStorage.getItem(WELCOME_KEY);
  } catch {
    return false;
  }
}

type Stage = "idle" | "newsletter" | "done";

export function NewsletterPrompt() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [stage, setStage] = useState<Stage>("idle");
  const skipPage = pathname === "/newsletter" || pathname === "/book";

  // Pop up on first load of the session
  useEffect(() => {
    if (skipPage || shownThisSession() || newsletterBlocked()) return;
    const t = setTimeout(() => {
      try {
        sessionStorage.setItem(WELCOME_KEY, "1");
      } catch {}
      setStage((s) => (s === "idle" ? "newsletter" : s));
    }, 3000);
    return () => clearTimeout(t);
  }, [skipPage]);


  const closeNewsletter = () => {
    setStage("done");
    try {
      localStorage.setItem(NL_KEY, String(Date.now()));
    } catch {}
  };

  // Lock page scroll and close with Escape while a pop-up is open
  useEffect(() => {
    if (stage !== "newsletter") return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeNewsletter();
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  });

  const open = stage === "newsletter";
  const pop = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : { initial: { opacity: 0, y: 40, scale: 0.94 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: 20, scale: 0.97 } };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="overlay"
          className="fixed inset-0 z-[80] flex items-end justify-center bg-n950/70 p-3 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeNewsletter}
        >
          <AnimatePresence mode="wait">
            {stage === "newsletter" && (
              <motion.div
                key="newsletter"
                role="dialog"
                aria-modal="true"
                aria-label="Subscribe to My Mind and Me"
                onClick={(e) => e.stopPropagation()}
                {...pop}
                transition={{ type: "spring", stiffness: 240, damping: 24 }}
                className="relative grid w-full max-w-3xl overflow-hidden rounded-[2rem] bg-[#fbf3e6] text-n900 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] sm:grid-cols-[0.9fr_1.1fr]"
              >
                <CloseButton onClick={closeNewsletter} dark />
                <div className="relative hidden min-h-[22rem] sm:block">
                  <Image src="/img/portrait-pink.webp" alt="Coach Diddi smiling, her hand at her chin" fill sizes="22rem" loading="eager" className="object-cover object-top" />
                  <div className="absolute inset-0 bg-gradient-to-t from-n950/60 via-transparent to-transparent" />
                  <p className="signature absolute bottom-4 left-5 rotate-[-6deg] text-6xl text-gold" aria-hidden>Diddi</p>
                </div>
                <div className="p-7 sm:p-9">
                  <p className="aside text-xl text-[#a42a21]">hello, welcome!</p>
                  <h2 className="mt-1 text-3xl leading-tight sm:text-4xl">
                    Get <span className="italic text-[#a42a21]">My Mind and Me</span> in your inbox
                  </h2>
                  <p className="mt-3 text-n900/70">
                    Honest letters from Coach Diddi on the mind, personal growth and women&apos;s wellbeing, with a small tool to try and first word on events like BREATHE.
                  </p>
                  <Newsletter tone="light" withName source="popup" className="mt-6" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CloseButton({ onClick, dark }: { onClick: () => void; dark?: boolean }) {
  return (
    <button
      onClick={onClick}
      aria-label="Close"
      className={`absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full transition-colors ${dark ? "bg-white/80 text-n900 hover:bg-white" : "bg-white/10 text-white hover:bg-white/20"}`}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg>
    </button>
  );
}
