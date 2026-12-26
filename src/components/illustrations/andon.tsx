"use client";

import { motion, useReducedMotion } from "motion/react";

import { Hatch } from "./hatch";

const CENTER = { x: 400, y: 190 };
const RAYS = 28;

const rays = Array.from({ length: RAYS }, (_, index) => {
  const angle = (index / RAYS) * Math.PI * 2;
  const at = (radius: number) =>
    `${(CENTER.x + Math.cos(angle) * radius).toFixed(1)} ${(CENTER.y + Math.sin(angle) * radius).toFixed(1)}`;
  return `M${at(105)}L${at(620)}`;
}).join("");

/** An Andon stack light calling for help. */
export function AndonIllustration() {
  const reduced = useReducedMotion();

  return (
    <svg viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" aria-hidden className="size-full">
      <defs>
        <Hatch id="andon-hatch" />
      </defs>
      <path d={rays} stroke="var(--border)" strokeWidth="1.5" />
      {[0, 1, 2].map((ring) => (
        <motion.circle
          key={ring}
          cx={CENTER.x}
          cy={CENTER.y}
          r={110 + ring * 70}
          fill="none"
          stroke="var(--foreground)"
          initial={{ opacity: 0.35 - ring * 0.1 }}
          animate={reduced ? undefined : { opacity: [0, 0.6 - ring * 0.15, 0] }}
          transition={{ duration: 2.4, delay: ring * 0.3, repeat: Infinity, ease: "easeOut" }}
        />
      ))}
      <g stroke="var(--foreground)" strokeWidth="2" strokeLinejoin="round" fill="var(--background)">
        <path d="M350 142Q350 100 400 100T450 142Z" />
        <rect x="350" y="142" width="100" height="80" fill="var(--foreground)" />
        <rect x="350" y="222" width="100" height="80" />
        <rect x="350" y="222" width="100" height="80" fill="url(#andon-hatch)" />
        <rect x="350" y="302" width="100" height="80" />
        <rect x="336" y="382" width="128" height="22" />
        <rect x="386" y="404" width="28" height="130" />
      </g>
    </svg>
  );
}
