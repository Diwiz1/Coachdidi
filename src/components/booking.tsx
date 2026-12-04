"use client";

import { AnimatePresence, motion } from "motion/react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useNow } from "@/lib/use-now";
import { availability, contact, sessionTypes, whatsappLink } from "@/lib/data";
import { downloadIcs, formatLagos, lagosDate, lagosNow } from "@/lib/time";

const steps = ["Session", "Date and time", "Your details", "Confirm"] as const;

type Details = { name: string; phone: string; email: string; mode: "In person, Abuja" | "Online (video call)"; note: string };

export function Booking() {
  const params = useSearchParams();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [typeId, setTypeId] = useState<string | null>(() => {
    const t = params.get("type");
    return t && sessionTypes.some((s) => s.id === t) ? t : null;
  });
  const [dayIdx, setDayIdx] = useState<number | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [details, setDetails] = useState<Details>({ name: "", phone: "", email: "", mode: "Online (video call)", note: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof Details, string>>>({});
  const [sent, setSent] = useState(false);
  const live = useNow();
  const nowMs = live ? live.getTime() : null;
  const now = nowMs == null ? null : new Date(nowMs);

  // Next 14 days that have availability, in Lagos time.
  const days = (() => {
    if (nowMs == null) return [];
    const now = new Date(nowMs);
    const out: { date: Date; offset: number; slots: string[] }[] = [];
    const { minutes } = lagosNow(now);
    for (let i = 0; i < 21 && out.length < 14; i++) {
      const date = lagosDate(now, i, 12, 0);
      const weekday = lagosNow(date).day;
      let slots = availability[weekday] ?? [];
      if (i === 0) slots = slots.filter((s) => toMin(s) > minutes + 120);
      if (slots.length) out.push({ date, offset: i, slots });
    }
    return out;
  })();

  const type = sessionTypes.find((s) => s.id === typeId);
  const day = dayIdx != null ? days[dayIdx] : null;
  const start = now && day && slot ? lagosDate(now, day.offset, ...(slot.split(":").map(Number) as [number, number])) : null;

  const go = (n: number) => {
    setDir(n > step ? 1 : -1);
    setStep(n);
    const el = document.getElementById("booking")!;
    if (el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: "smooth" });
  };

  const validate = () => {
    const e: typeof errors = {};
    if (!details.name.trim()) e.name = "Enter your name so Coach Diddi knows who to expect.";
    if (!/^[+\d][\d\s-]{6,}$/.test(details.phone.trim())) e.phone = "Enter a phone number with WhatsApp, for example 0803 123 4567.";
    if (details.email && !/^\S+@\S+\.\S+$/.test(details.email)) e.email = "Check the email address, or leave it empty.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const summary =
    type && start
      ? `Hello Coach Diddi, I would like to book a session.\n\n` +
        `Session: ${type.name} (${type.length})\n` +
        `Date: ${formatLagos(start, { weekday: "long", day: "numeric", month: "long" })}\n` +
        `Time: ${formatLagos(start, { hour: "numeric", minute: "2-digit", hour12: true })} WAT\n` +
        `Format: ${details.mode}\n` +
        `Name: ${details.name}\nPhone: ${details.phone}` +
        (details.email ? `\nEmail: ${details.email}` : "") +
        (details.note ? `\n\nWhat I'd like to talk about: ${details.note}` : "")
      : "";

  const canNext = [!!type, !!slot, true, true][step];

  return (
    <div id="booking" className="grid scroll-mt-28 gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14">
      <div className="min-w-0">
        {/* Progress */}
        <ol className="mb-10 flex gap-2" aria-label="Booking steps">
          {steps.map((s, n) => (
            <li key={s} className="flex-1">
              <button
                onClick={() => n < step && go(n)}
                disabled={n >= step}
                className="w-full text-left disabled:cursor-default"
                aria-current={n === step ? "step" : undefined}
              >
                <span className="block h-1.5 overflow-hidden rounded-full bg-ink/10">
                  <motion.span className="block h-full rounded-full bg-terracotta" initial={false} animate={{ width: n <= step ? "100%" : "0%" }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} />
                </span>
                <span className={`mt-2 hidden font-display text-sm sm:block ${n === step ? "font-semibold text-ink" : "text-ink-soft"}`}>
                  {n + 1}. {s}
                </span>
              </button>
            </li>
          ))}
        </ol>

        <div className="relative min-h-[26rem]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={sent ? "sent" : step}
              custom={dir}
              initial={{ opacity: 0, x: dir * 32 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -32 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {sent ? (
                <Sent start={start!} typeName={type!.name} minutes={type!.minutes} onRestart={() => { setSent(false); setStep(0); setSlot(null); setDayIdx(null); }} />
              ) : step === 0 ? (
                <fieldset>
                  <legend className="font-display text-3xl font-semibold tracking-[-0.02em]">What would you like to book?</legend>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {sessionTypes.map((s) => {
                      const on = s.id === typeId;
                      return (
                        <label
                          key={s.id}
                          className={`relative cursor-pointer rounded-[22px] border-2 p-6 transition-colors ${on ? "border-terracotta bg-white" : "border-ink/10 hover:border-ink/30"}`}
                        >
                          <input type="radio" name="type" value={s.id} checked={on} onChange={() => setTypeId(s.id)} className="sr-only" />
                          <span className="flex items-start justify-between gap-3">
                            <span className="font-display text-xl font-semibold">{s.name}</span>
                            <span className={`mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 ${on ? "border-terracotta" : "border-ink/25"}`}>
                              {on && <motion.span layoutId="radio" className="h-2.5 w-2.5 rounded-full bg-terracotta" />}
                            </span>
                          </span>
                          <span className="mt-1 block font-display text-sm text-navy">{s.length}, {s.price.toLowerCase()}</span>
                          <span className="mt-3 block text-base text-ink-soft">{s.detail}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              ) : step === 1 ? (
                <div>
                  <h2 className="text-3xl font-medium">Choose a day and time</h2>
                  <p className="mt-2 text-ink-soft">All times are Abuja time (WAT). Coach Diddi confirms every booking personally.</p>
                  <div className="-mx-4 mt-6 flex snap-x gap-2 overflow-x-auto px-4 pb-3" role="listbox" aria-label="Available days" data-lenis-prevent>
                    {days.map((d, n) => {
                      const on = n === dayIdx;
                      return (
                        <button
                          key={n}
                          role="option"
                          aria-selected={on}
                          onClick={() => { setDayIdx(n); setSlot(null); }}
                          className={`w-[4.6rem] shrink-0 snap-start rounded-2xl border-2 py-3 text-center font-display transition-colors ${on ? "border-terracotta bg-terracotta text-white" : "border-ink/10 bg-white hover:border-ink/30"}`}
                        >
                          <span className="block text-xs">{formatLagos(d.date, { weekday: "short" })}</span>
                          <span className="block text-2xl font-semibold">{formatLagos(d.date, { day: "numeric" })}</span>
                          <span className="block text-xs">{formatLagos(d.date, { month: "short" })}</span>
                        </button>
                      );
                    })}
                  </div>
                  <AnimatePresence mode="wait">
                    {day ? (
                      <motion.div key={dayIdx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6">
                        <p className="font-display font-medium">{formatLagos(day.date, { weekday: "long", day: "numeric", month: "long" })}</p>
                        <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                          {day.slots.map((s) => (
                            <button
                              key={s}
                              onClick={() => setSlot(s)}
                              aria-pressed={slot === s}
                              className={`rounded-full border-2 py-3 font-display font-medium tabular-nums transition-colors ${slot === s ? "border-ink bg-ink text-ivory" : "border-ink/10 bg-white hover:border-ink/40"}`}
                            >
                              {to12(s)}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    ) : (
                      <p className="mt-6 font-display text-ink-soft">Pick a day to see the open times.</p>
                    )}
                  </AnimatePresence>
                </div>
              ) : step === 2 ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (validate()) go(3);
                  }}
                  noValidate
                  id="details-form"
                >
                  <h2 className="text-3xl font-medium">Tell us about you</h2>
                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <Field label="Full name" error={errors.name}>
                      <input autoComplete="name" value={details.name} onChange={(e) => setDetails({ ...details, name: e.target.value })} />
                    </Field>
                    <Field label="Phone (WhatsApp)" error={errors.phone}>
                      <input type="tel" autoComplete="tel" inputMode="tel" value={details.phone} onChange={(e) => setDetails({ ...details, phone: e.target.value })} />
                    </Field>
                    <Field label="Email (optional)" error={errors.email}>
                      <input type="email" autoComplete="email" value={details.email} onChange={(e) => setDetails({ ...details, email: e.target.value })} />
                    </Field>
                    <fieldset>
                      <legend className="mb-2 font-display text-sm font-medium">Where</legend>
                      <div className="flex gap-2">
                        {(["Online (video call)", "In person, Abuja"] as const).map((m) => (
                          <button
                            type="button"
                            key={m}
                            onClick={() => setDetails({ ...details, mode: m })}
                            aria-pressed={details.mode === m}
                            className={`flex-1 rounded-xl border-2 px-3 py-3 font-display text-sm font-medium ${details.mode === m ? "border-terracotta bg-white" : "border-ink/10"}`}
                          >
                            {m.split(" (")[0].split(",")[0]}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                    <Field label="What would you like to talk about? (optional)" className="sm:col-span-2">
                      <textarea rows={4} value={details.note} onChange={(e) => setDetails({ ...details, note: e.target.value })} placeholder="A sentence or two is enough. Everything you share stays private." />
                    </Field>
                  </div>
                </form>
              ) : (
                <div>
                  <h2 className="text-3xl font-medium">Check and send your request</h2>
                  <p className="mt-2 text-ink-soft">Your request opens in WhatsApp, ready to send. Coach Diddi&apos;s team replies to confirm the time and any fee.</p>
                  <pre className="mt-6 whitespace-pre-wrap rounded-[22px] bg-white p-6 font-serif text-base leading-relaxed">{summary}</pre>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {!sent && (
          <div className="mt-10 flex items-center justify-between gap-4 border-t border-ink/10 pt-6">
            <button onClick={() => go(step - 1)} className={`font-display font-medium underline-offset-4 hover:underline ${step === 0 ? "invisible" : ""}`}>
              Back
            </button>
            {step < 2 && (
              <button
                onClick={() => go(step + 1)}
                disabled={!canNext}
                className="rounded-full bg-terracotta px-8 py-3.5 font-display font-medium text-white transition-colors hover:bg-terracotta-deep disabled:cursor-not-allowed disabled:bg-ink/20"
              >
                {step === 0 ? "Choose a time" : "Add your details"}
              </button>
            )}
            {step === 2 && (
              <button form="details-form" className="rounded-full bg-terracotta px-8 py-3.5 font-display font-medium text-white hover:bg-terracotta-deep">
                Review booking
              </button>
            )}
            {step === 3 && (
              <a
                href={whatsappLink(summary)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setTimeout(() => setSent(true), 400)}
                className="rounded-full bg-terracotta px-8 py-3.5 font-display font-medium text-white hover:bg-terracotta-deep"
              >
                Send on WhatsApp
              </a>
            )}
          </div>
        )}
      </div>

      {/* Summary card */}
      <aside className="h-fit rounded-[28px] bg-navy p-7 text-ivory lg:sticky lg:top-28">
        <h2 className="text-xl font-medium text-ivory">Your booking</h2>
        <dl className="mt-5 space-y-4 font-display">
          <Row k="Session" v={type ? `${type.name}, ${type.length}` : "Not chosen yet"} />
          <Row k="When" v={start ? `${formatLagos(start, { weekday: "short", day: "numeric", month: "short" })}, ${to12(slot!)}` : "Not chosen yet"} />
          <Row k="Where" v={step >= 2 ? details.mode : "Online or in Abuja"} />
          <Row k="Fee" v={type ? type.price : "Shown after you choose"} />
        </dl>
        <p className="mt-6 border-t border-white/10 pt-5 text-base text-ivory/70">
          Prefer to talk first? Call <a className="text-ivory underline underline-offset-4" href={`tel:+${contact.phoneRaw}`}>{contact.phone}</a>.
        </p>
      </aside>
    </div>
  );
}

function Sent({ start, typeName, minutes, onRestart }: { start: Date; typeName: string; minutes: number; onRestart: () => void }) {
  return (
    <div className="py-6 text-center">
      <svg className="mx-auto h-24 w-24" viewBox="0 0 96 96" aria-hidden>
        <motion.circle cx="48" cy="48" r="44" fill="none" stroke="var(--color-terracotta)" strokeWidth="4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7 }} />
        <motion.path d="M30 49l12 12 24-26" fill="none" stroke="var(--color-terracotta)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 0.5 }} />
      </svg>
      <h2 className="mt-6 text-4xl font-medium">Request sent</h2>
      <p className="mx-auto mt-3 max-w-md text-ink-soft">
        Once you send the WhatsApp message, Coach Diddi&apos;s team confirms your {typeName.toLowerCase()} for{" "}
        {formatLagos(start, { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit", hour12: true })}.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          onClick={() => downloadIcs({ title: `${typeName} with Coach Diddi`, start, end: new Date(start.getTime() + minutes * 60000), location: "To be confirmed", filename: "coach-diddi-session.ics" })}
          className="rounded-full bg-ink px-6 py-3 font-display font-medium text-white hover:bg-terracotta"
        >
          Add to calendar
        </button>
        <button onClick={onRestart} className="rounded-full border border-ink/20 px-6 py-3 font-display font-medium hover:bg-white">
          Book another session
        </button>
      </div>
    </div>
  );
}

function Field({ label, error, children, className = "" }: { label: string; error?: string; children: React.ReactElement<React.InputHTMLAttributes<HTMLInputElement>>; className?: string }) {
  const id = label.toLowerCase().replace(/\W+/g, "-");
  const child = children;
  const Comp = child.type as React.ElementType;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block font-display text-sm font-medium">{label}</label>
      <Comp
        {...child.props}
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className={`w-full rounded-xl border-2 bg-white px-4 py-3 font-display outline-none transition-colors focus:border-terracotta ${error ? "border-terracotta" : "border-ink/10"}`}
      />
      <AnimatePresence>
        {error && (
          <motion.p id={`${id}-err`} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-1.5 font-display text-sm text-terracotta-ink">
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="text-sm text-mint">{k}</dt>
      <dd className="text-ivory">{v}</dd>
    </div>
  );
}

const toMin = (s: string) => {
  const [h, m] = s.split(":").map(Number);
  return h * 60 + m;
};
const to12 = (s: string) => {
  const [h, m] = s.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")}${h >= 12 ? "pm" : "am"}`;
};
