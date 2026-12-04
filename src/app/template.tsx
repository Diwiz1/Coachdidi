"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Page transition: each route fades in (300ms, ease-out).
 * Opacity only: a transform here would break fixed/sticky children
 * such as the mobile booking bar.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  );
}
