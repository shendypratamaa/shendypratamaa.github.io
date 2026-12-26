"use client";

import { motion, useReducedMotion } from "motion/react";

import { Hatch } from "./hatch";

const stack = [
  { x: 60, y: 424, hatched: true },
  { x: 289, y: 424, hatched: false },
  { x: 518, y: 424, hatched: true },
  { x: 60, y: 324, hatched: false },
  { x: 518, y: 324, hatched: true },
];

const ribs = Array.from({ length: 11 }, (_, index) => `M${20 + index * 18} 14V82`).join("");

function ShippingContainer({ x, y, hatched }: { x: number; y: number; hatched: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="222" height="96" fill="var(--background)" stroke="var(--foreground)" strokeWidth="2" />
      {hatched ? (
        <rect width="222" height="96" fill="url(#customs-hatch)" />
      ) : (
        <path d={ribs} stroke="var(--line)" strokeWidth="2" />
      )}
    </g>
  );
}

/** A crane lowering a container into its place in the stack. */
export function CustomsIllustration() {
  const reduced = useReducedMotion();

  return (
    <svg viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" aria-hidden className="size-full">
      <defs>
        <Hatch id="customs-hatch" />
      </defs>
      <path
        d="M289 0V424M511 0V424M0 324H800M0 420H800"
        stroke="var(--line)"
        strokeOpacity="0.7"
        strokeDasharray="4 5"
      />
      {stack.map((box) => (
        <ShippingContainer key={`${box.x}-${box.y}`} {...box} />
      ))}
      <motion.g
        initial={{ y: 0 }}
        animate={reduced ? undefined : { y: [0, 104, 104, 0] }}
        transition={{ duration: 9, times: [0, 0.4, 0.6, 1], repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M400 -140V112M400 112L303 220M400 112L497 220"
          fill="none"
          stroke="var(--foreground)"
          strokeWidth="2"
        />
        <circle
          cx="400"
          cy="112"
          r="10"
          fill="var(--background)"
          stroke="var(--foreground)"
          strokeWidth="2"
        />
        <ShippingContainer x={289} y={220} hatched={false} />
      </motion.g>
    </svg>
  );
}
