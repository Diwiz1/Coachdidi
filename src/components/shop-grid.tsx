"use client";

import { AnimatePresence, motion } from "motion/react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { products } from "@/lib/data";
import { ProductCard } from "./product-card";

const cats = ["All", "Adults", "Parents & teachers", "Children", "Book"] as const;

export function ShopGrid() {
  const params = useSearchParams();
  const [cat, setCat] = useState<(typeof cats)[number]>(() => {
    const c = params.get("c");
    return c && (cats as readonly string[]).includes(c) ? (c as (typeof cats)[number]) : "All";
  });

  const list = cat === "All" ? products : products.filter((p) => p.category === cat);

  return (
    <>
      <div className="sticky top-20 z-20 -mx-4 mb-10 overflow-x-auto bg-paper/90 px-4 py-3 backdrop-blur-md sm:mx-0 sm:px-0" data-lenis-prevent>
        <div className="flex w-max gap-2" role="tablist" aria-label="Filter products">
          {cats.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={`relative rounded-full px-5 py-2 font-display font-medium transition-colors ${cat === c ? "text-ivory" : "text-ink hover:bg-ivory-deep"}`}
            >
              {cat === c && <motion.span layoutId="shop-tab" className="absolute inset-0 -z-10 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
              {c}
              <span className="ml-1.5 text-sm opacity-60">{c === "All" ? products.length : products.filter((p) => p.category === c).length}</span>
            </button>
          ))}
        </div>
      </div>
      <motion.div layout className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProductCard p={p} priority={i < 4} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
