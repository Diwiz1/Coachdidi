"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Thin bar under the header that fills as you read. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  return <motion.div className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-mint to-red" style={{ scaleX: x }} aria-hidden />;
}
