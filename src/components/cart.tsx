"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { naira, products, whatsappLink } from "@/lib/data";

type Line = { id: string; qty: number };
type CartCtx = {
  lines: Line[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (id: string) => void;
  change: (id: string, delta: number) => void;
  lastAdded: string | null;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "cwd-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [open, setOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      // Restoring from browser storage after hydration is intentional.
      if (raw) setLines(JSON.parse(raw)); // eslint-disable-line react-hooks/set-state-in-effect
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {}
  }, [lines]);

  const add = useCallback((id: string) => {
    setLines((ls) => {
      const found = ls.find((l) => l.id === id);
      return found ? ls.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l)) : [...ls, { id, qty: 1 }];
    });
    setLastAdded(id);
    setTimeout(() => setLastAdded(null), 1600);
  }, []);

  const change = useCallback((id: string, delta: number) => {
    setLines((ls) => ls.map((l) => (l.id === id ? { ...l, qty: l.qty + delta } : l)).filter((l) => l.qty > 0));
  }, []);

  const value = useMemo(() => {
    const count = lines.reduce((a, l) => a + l.qty, 0);
    const total = lines.reduce((a, l) => a + l.qty * (products.find((p) => p.id === l.id)?.price ?? 0), 0);
    return { lines, count, total, open, setOpen, add, change, lastAdded };
  }, [lines, open, add, change, lastAdded]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <CartDrawer />
    </Ctx.Provider>
  );
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}

function CartDrawer() {
  const { lines, total, open, setOpen, change } = useCart();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  const order =
    "Hello Coach Diddi, I would like to order:\n" +
    lines
      .map((l) => {
        const p = products.find((x) => x.id === l.id)!;
        return `- ${l.qty} x ${p.name} (${naira(p.price * l.qty)})`;
      })
      .join("\n") +
    `\nTotal: ${naira(total)}\n\nMy delivery address is: `;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Your basket"
            className="fixed right-0 top-0 z-[70] flex h-dvh w-full max-w-md flex-col bg-paper shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 32 }}
            data-lenis-prevent
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
              <h2 className="text-2xl font-medium">Your basket</h2>
              <button onClick={() => setOpen(false)} className="rounded-full p-2 hover:bg-ivory-deep" aria-label="Close basket">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <p className="text-ink-soft">Your basket is empty. Card decks and the book are in the shop.</p>
                <a href="/shop" onClick={() => setOpen(false)} className="rounded-full bg-terracotta px-6 py-3 font-display font-medium text-white hover:bg-terracotta-deep">
                  Browse the shop
                </a>
              </div>
            ) : (
              <>
                <ul className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
                  <AnimatePresence initial={false}>
                    {lines.map((l) => {
                      const p = products.find((x) => x.id === l.id)!;
                      return (
                        <motion.li
                          key={l.id}
                          layout
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="flex gap-4"
                        >
                          <Image src={p.image} alt="" width={72} height={96} className="h-24 w-[72px] rounded-lg object-cover" />
                          <div className="flex flex-1 flex-col">
                            <p className="font-display font-medium leading-tight">{p.name}</p>
                            <p className="text-base text-ink-soft">{naira(p.price)}</p>
                            <div className="mt-auto flex items-center gap-3">
                              <button onClick={() => change(l.id, -1)} className="h-8 w-8 rounded-full border border-ink/20 hover:bg-ivory-deep" aria-label={`Remove one ${p.name}`}>−</button>
                              <span className="w-5 text-center font-display tabular-nums">{l.qty}</span>
                              <button onClick={() => change(l.id, 1)} className="h-8 w-8 rounded-full border border-ink/20 hover:bg-ivory-deep" aria-label={`Add one ${p.name}`}>+</button>
                            </div>
                          </div>
                        </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </ul>
                <div className="border-t border-ink/10 px-6 py-6">
                  <div className="mb-4 flex justify-between font-display text-xl">
                    <span>Total</span>
                    <span className="tabular-nums">{naira(total)}</span>
                  </div>
                  <a
                    href={whatsappLink(order)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-4 font-display font-medium text-white hover:bg-terracotta-deep"
                  >
                    Order on WhatsApp
                  </a>
                  <p className="mt-3 text-center text-sm text-ink-soft">Coach Diddi&apos;s team confirms delivery and payment details with you.</p>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
