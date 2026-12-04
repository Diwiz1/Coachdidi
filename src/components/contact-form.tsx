"use client";

import { useState } from "react";
import { contact, whatsappLink } from "@/lib/data";

const topics = ["One-to-one coaching", "Training for my organisation", "Speaking invitation", "Shop order", "Something else"];

export function ContactForm() {
  const [f, setF] = useState({ name: "", topic: topics[0], message: "" });
  const [err, setErr] = useState<string | null>(null);

  const text = `Hello Coach Diddi, my name is ${f.name}.\nTopic: ${f.topic}\n\n${f.message}`;

  const send = (via: "wa" | "email") => {
    if (!f.name.trim() || !f.message.trim()) {
      setErr("Add your name and a message before sending.");
      return;
    }
    setErr(null);
    const url = via === "wa" ? whatsappLink(text) : `mailto:${contact.email}?subject=${encodeURIComponent(f.topic)}&body=${encodeURIComponent(text)}`;
    window.open(url, via === "wa" ? "_blank" : "_self");
  };

  const input = "w-full rounded-xl border-2 border-ink/10 bg-white px-4 py-3 font-display outline-none transition-colors focus:border-terracotta";

  return (
    <form onSubmit={(e) => { e.preventDefault(); send("wa"); }} className="space-y-5" noValidate>
      <div>
        <label htmlFor="c-name" className="mb-2 block font-display text-sm font-medium">Your name</label>
        <input id="c-name" autoComplete="name" className={input} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
      </div>
      <div>
        <label htmlFor="c-topic" className="mb-2 block font-display text-sm font-medium">What is it about?</label>
        <select id="c-topic" className={input} value={f.topic} onChange={(e) => setF({ ...f, topic: e.target.value })}>
          {topics.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="c-msg" className="mb-2 block font-display text-sm font-medium">Message</label>
        <textarea id="c-msg" rows={5} className={input} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
      </div>
      {err && <p className="font-display text-sm text-terracotta-ink" role="alert">{err}</p>}
      <div className="flex flex-wrap gap-3">
        <button className="rounded-full bg-terracotta px-7 py-3.5 font-display font-medium text-white hover:bg-terracotta-deep">Send on WhatsApp</button>
        <button type="button" onClick={() => send("email")} className="rounded-full border border-ink/20 px-7 py-3.5 font-display font-medium hover:bg-white">Send by email</button>
      </div>
    </form>
  );
}
