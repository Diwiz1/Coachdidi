"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { articles, topics } from "@/lib/articles";
import { ArticleCard } from "./article-card";

export function ArticlesBrowser() {
  const [topic, setTopic] = useState<string>("All");
  const list = topic === "All" ? articles : articles.filter((a) => a.topic === topic);
  const [first, ...rest] = list;

  return (
    <>
      <div className="-mx-4 mb-12 overflow-x-auto px-4 sm:mx-0 sm:px-0" data-lenis-prevent>
        <div className="flex w-max gap-2" role="tablist" aria-label="Filter by topic">
          {["All", ...topics].map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={topic === t}
              onClick={() => setTopic(t)}
              className={`relative rounded-full px-5 py-2 font-display font-medium transition-colors ${topic === t ? "text-ivory" : "text-ink hover:bg-ivory-deep"}`}
            >
              {topic === t && <motion.span layoutId="topic-pill" className="absolute inset-0 -z-10 rounded-full bg-terracotta" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
              {t}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={topic} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
          {first && <ArticleCard a={first} size="lg" />}
          {rest.length > 0 && (
            <div className="mt-16 grid gap-x-8 gap-y-14 border-t border-ink/10 pt-14 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((a) => (
                <ArticleCard key={a.slug} a={a} />
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
