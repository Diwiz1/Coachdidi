"use client";

import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { naira, productAlt, type Product } from "@/lib/data";
import { useCart } from "./cart";

/** Product card with a 3D tilt and a light glare that follow the pointer. */
export function ProductCard({ p, priority }: { p: Product; priority?: boolean }) {
  const { add, lastAdded, setOpen } = useCart();
  const reduce = useReducedMotion();
  const added = lastAdded === p.id;

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(px, [0, 1], [-10, 10]), { stiffness: 200, damping: 20 });
  const gx = useTransform(px, (v) => `${v * 100}%`);
  const gy = useTransform(py, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgb(255 255 255 / 0.45), transparent 55%)`;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <article className="group flex flex-col">
      <div className="[perspective:1000px]" onPointerMove={onMove} onPointerLeave={onLeave}>
        <motion.div
          style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
          className="relative aspect-[3/4] overflow-hidden rounded-[20px] bg-white shadow-[0_20px_40px_-24px_rgb(14_26_43/0.22)] ring-1 ring-black/5 transition-shadow duration-500 group-hover:shadow-[0_40px_70px_-30px_rgb(14_26_43/0.35)]"
        >
          <Image
            src={p.image}
            alt={productAlt(p)}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 22vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
          />
          <motion.span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: glare }} aria-hidden />
          {/* Quick add slides up on hover (always visible on touch) */}
          <div className="absolute inset-x-3 bottom-3 translate-y-0 opacity-100 transition-all duration-300 [@media(hover:hover)]:translate-y-3 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100">
            <button
              onClick={() => (added ? setOpen(true) : add(p.id))}
              className={`relative w-full overflow-hidden rounded-full py-3 text-sm font-semibold text-white shadow-lg backdrop-blur-md transition-colors ${added ? "bg-navy" : "bg-ink/90 hover:bg-terracotta"}`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={added ? "a" : "b"} className="block" initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={{ duration: 0.2 }}>
                  {added ? "Added. View basket" : `Add to basket, ${naira(p.price)}`}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </motion.div>
      </div>
      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-sm text-ink-soft">{p.category === "Book" ? "Book" : `Card deck, ${p.category.toLowerCase()}`}</p>
        <div className="mt-1 flex items-baseline justify-between gap-3">
          <h3 className="text-xl font-medium leading-tight">{p.name}</h3>
          <span className="shrink-0 font-serif text-lg tabular-nums">{naira(p.price)}</span>
        </div>
        {p.note && <p className="mt-1 text-base text-ink-soft">{p.note}</p>}
      </div>
    </article>
  );
}
