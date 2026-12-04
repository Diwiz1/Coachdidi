"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";

/**
 * Sign-up form for "My Mind and Me", Coach Diddi's newsletter.
 * tone: colour scheme of the surface it sits on.
 * withName: also ask for a first name (used on the feature band and page).
 */
export function Newsletter({
  tone = "dark",
  withName = false,
  source = "site",
  className = "mt-8 max-w-md",
  accent = "claret",
}: {
  tone?: "dark" | "light";
  withName?: boolean;
  source?: string;
  className?: string;
  accent?: "claret" | "saffron";
}) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setState("error");
      setMsg("Enter an email address like name@example.com.");
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, source }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setState("done");
      try {
        localStorage.setItem("cwd-subscribed", "1");
      } catch {}
    } catch (err) {
      setState("error");
      setMsg(err instanceof Error && err.message ? err.message : "Subscription failed. Try again in a moment.");
    }
  }

  const dark = tone === "dark";
  const field = `min-w-0 w-0 flex-1 bg-transparent px-4 font-display outline-none ${dark ? "text-ivory placeholder:text-white/50" : "text-ink placeholder:text-ink-soft/70"}`;

  return (
    <div className={className}>
      <AnimatePresence mode="wait">
        {state === "done" ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className={`flex items-center gap-4 rounded-2xl px-5 py-4 font-display ${dark ? "bg-white/10 text-ivory" : "bg-white text-ink shadow-sm"}`}
            role="status"
          >
            <svg className="h-9 w-9 shrink-0" viewBox="0 0 36 36" aria-hidden>
              <motion.circle cx="18" cy="18" r="16" fill="none" stroke="var(--color-mint)" strokeWidth="2.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5 }} />
              <motion.path d="M11 18.5l5 5 9-10" fill="none" stroke="var(--color-mint)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.4, duration: 0.4 }} />
            </svg>
            <span>
              <span className="block font-semibold">{name ? `Welcome, ${name.split(" ")[0]}.` : "You're in."}</span>
              <span className="text-sm opacity-80">Look out for My Mind and Me in your inbox.</span>
            </span>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} exit={{ opacity: 0, y: -8 }} noValidate className="space-y-2.5">
            {withName && (
              <div className={`flex rounded-full p-1.5 ${dark ? "bg-white/10 focus-within:bg-white/15" : "bg-white shadow-sm"}`}>
                <label htmlFor={`${id}-name`} className="sr-only">First name (optional)</label>
                <input id={`${id}-name`} autoComplete="given-name" placeholder="First name (optional)" value={name} onChange={(e) => setName(e.target.value)} className={`${field} py-2.5`} />
              </div>
            )}
            <div className={`flex rounded-full p-1.5 ${dark ? "bg-white/10 focus-within:bg-white/15" : "bg-white shadow-sm"}`}>
              <label htmlFor={`${id}-email`} className="sr-only">Email address</label>
              <input
                id={`${id}-email`}
                type="email"
                autoComplete="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (state === "error") setState("idle");
                }}
                aria-invalid={state === "error"}
                aria-describedby={state === "error" ? `${id}-err` : undefined}
                className={field}
              />
              <button
                disabled={state === "sending"}
                className={`shrink-0 rounded-full px-5 py-2.5 font-display font-bold transition-colors disabled:opacity-60 ${dark || accent === "saffron" ? "bg-gold text-n950 hover:bg-white" : "bg-n900 text-white hover:bg-signal"}`}
              >
                {state === "sending" ? "Subscribing…" : "Subscribe"}
              </button>
            </div>
            {state === "error" && (
              <p id={`${id}-err`} className={`px-4 font-display text-sm ${dark ? "text-mint" : "text-terracotta-ink"}`}>
                {msg}
              </p>
            )}
            <p className={`px-4 font-display text-xs ${dark ? "text-ivory/55" : "text-ink-soft"}`}>Free. No spam. Unsubscribe with one click.</p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
