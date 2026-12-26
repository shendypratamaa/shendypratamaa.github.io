"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

export function Taglines({ lines }: { lines: readonly string[] }) {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => setIndex((current) => (current + 1) % lines.length), 4000);
    return () => clearInterval(timer);
  }, [reduced, lines.length]);

  return (
    <>
      <p className="sr-only">{lines.join(" ")}</p>
      <div aria-hidden className="relative h-10 overflow-hidden sm:h-6">
        <AnimatePresence initial={false}>
          <motion.p
            key={index}
            className="absolute inset-x-0 font-mono text-sm leading-5 text-muted-foreground sm:leading-6"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {lines[index]}
          </motion.p>
        </AnimatePresence>
      </div>
    </>
  );
}
