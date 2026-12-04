"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const SITE = "https://www.coachingwithdiddi.com";

export function ShareButtons({ title, path }: { title: string; path: string }) {
  const [copied, setCopied] = useState(false);
  const url = SITE + path;
  const text = `${title} by Coach Diddi`;

  const links = [
    { label: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}` },
    { label: "X", href: `https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}` },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <div className="flex flex-wrap gap-2">
      {links.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-ink/15 px-4 py-2 font-display text-sm font-medium hover:border-terracotta hover:text-terracotta-ink">
          {l.label}
        </a>
      ))}
      <button onClick={copy} className="relative min-w-[6.5rem] overflow-hidden rounded-full bg-ink px-4 py-2 font-display text-sm font-medium text-white hover:bg-terracotta">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={copied ? "c" : "n"} className="block" initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }}>
            {copied ? "Link copied" : "Copy link"}
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  );
}
