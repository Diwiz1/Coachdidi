"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "./cart";

const nav = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Coaching" },
  { href: "/events", label: "Events" },
  { href: "/articles", label: "Articles" },
  { href: "/shop", label: "Shop" },
  { href: "/contact", label: "Contact" },
];

export function Logo({ className = "h-10 w-auto" }: { className?: string }) {
  return <Image src="/img/logo.webp" alt="Coaching with Diddi" width={348} height={133} priority className={className} />;
}

export function Header() {
  const pathname = usePathname();
  const { count, setOpen, lastAdded } = useCart();
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 16);
    setHidden(y > 500 && y > prev && !menu);
  });

  useEffect(() => {
    document.documentElement.style.overflow = menu ? "hidden" : "";
  }, [menu]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bone">
        Skip to content
      </a>
      <motion.header
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className={`on-dark fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${
          scrolled || menu ? "border-white/10 bg-n900/85 backdrop-blur-xl" : "border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
          <Link href="/" aria-label="Coaching with Diddi, home" className="shrink-0 rounded-2xl bg-white px-3 py-1.5 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.5)] transition-transform duration-300 hover:-translate-y-0.5">
            <Logo className="h-9 w-auto lg:h-10" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {nav.map((n) => {
              const active = pathname.startsWith(n.href);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 text-[0.95rem] transition-colors ${active ? "text-ink" : "text-ink-soft hover:text-ink"}`}
                >
                  {n.label}
                  {active && <motion.span layoutId="nav-dot" className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gold" />}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setOpen(true)}
              className="relative rounded-full p-2.5 text-ink transition-colors hover:bg-white/10"
              aria-label={`Open basket, ${count} item${count === 1 ? "" : "s"}`}
            >
              <motion.span className="block" animate={lastAdded ? { rotate: [0, -14, 10, -6, 0] } : {}} transition={{ duration: 0.6 }}>
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z" />
                  <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                </svg>
              </motion.span>
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.4 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-signal px-1 text-[11px] font-semibold text-white"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <Link
              href="/book"
              className="press hidden rounded-full bg-white px-5 py-2.5 text-[0.95rem] font-medium text-n900 transition-colors hover:bg-signal hover:text-white sm:inline-block"
            >
              Book a session
            </Link>
            <button
              onClick={() => setMenu((m) => !m)}
              className="rounded-full p-2.5 text-ink lg:hidden"
              aria-expanded={menu}
              aria-controls="mobile-menu"
              aria-label={menu ? "Close menu" : "Open menu"}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                <motion.path animate={{ d: menu ? "M6 6L18 18" : "M4 9L20 9" }} />
                <motion.path animate={{ d: menu ? "M6 18L18 6" : "M4 15L20 15" }} />
              </svg>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menu && (
          <motion.div
            id="mobile-menu"
            className="on-dark fixed inset-0 z-40 flex flex-col bg-n900 px-6 pb-10 pt-28 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {[{ href: "/", label: "Home" }, ...nav, { href: "/newsletter", label: "Newsletter" }].map((n, i) => (
                <motion.div key={n.href} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.035 }}>
                  <Link href={n.href} onClick={() => setMenu(false)} className="block border-b border-ink/10 py-3.5 font-display text-3xl font-semibold tracking-tight">
                    {n.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <Link href="/book" onClick={() => setMenu(false)} className="mt-auto rounded-full bg-white py-4 text-center text-lg font-medium text-n900">
              Book a session
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
