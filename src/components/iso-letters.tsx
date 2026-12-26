"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useRef } from "react";

import { type Cell, layoutWord } from "@/lib/pixel-font";

const WIDTH = 768;
const HEIGHT = 488;
const UNIT = 15.5;
const DEPTH = 9;
const ORIGIN = { x: 190, y: 36 };

/** Isometric projection: columns run down-right, rows run down-left, 30 degrees each. */
function project(col: number, row: number, drop = 0) {
  const x = ORIGIN.x + (col - row) * UNIT * Math.cos(Math.PI / 6);
  const y = ORIGIN.y + (col + row) * UNIT * 0.5 + drop;
  return `${x.toFixed(1)} ${y.toFixed(1)}`;
}

type Block = { key: string; top: string; sides: string[]; edges: string };

/** Turns pixel cells into blocks, sorted from back to front so near ones cover far ones. */
function toBlocks(cells: Cell[]): Block[] {
  const filled = new Set(cells.map(({ col, row }) => `${col},${row}`));
  const has = (col: number, row: number) => filled.has(`${col},${row}`);

  return cells
    .toSorted((a, b) => a.col + a.row - (b.col + b.row))
    .map(({ col, row }) => {
      const back = project(col, row);
      const right = project(col + 1, row);
      const front = project(col + 1, row + 1);
      const left = project(col, row + 1);
      const rightDown = project(col + 1, row, DEPTH);
      const frontDown = project(col + 1, row + 1, DEPTH);
      const leftDown = project(col, row + 1, DEPTH);

      const sides: string[] = [];
      let edges = "";
      if (!has(col, row - 1)) edges += `M${back}L${right}`;
      if (!has(col - 1, row)) edges += `M${back}L${left}`;
      if (!has(col + 1, row)) {
        sides.push(`M${right}L${front}L${frontDown}L${rightDown}Z`);
        edges += `M${right}L${front}M${rightDown}L${frontDown}`;
        if (!has(col + 1, row - 1) && !has(col, row - 1)) edges += `M${right}L${rightDown}`;
        if (!has(col, row + 1) || has(col + 1, row + 1)) edges += `M${front}L${frontDown}`;
      }
      if (!has(col, row + 1)) {
        sides.push(`M${left}L${front}L${frontDown}L${leftDown}Z`);
        edges += `M${left}L${front}M${leftDown}L${frontDown}`;
        if (!has(col - 1, row + 1) && !has(col - 1, row)) edges += `M${left}L${leftDown}`;
        if (has(col + 1, row + 1)) edges += `M${front}L${frontDown}`;
      }
      return { key: `${col},${row}`, top: `M${back}L${right}L${front}L${left}Z`, sides, edges };
    });
}

// The back word comes first, because later letters are drawn over earlier ones.
const letters = [
  ...layoutWord(["S", "H", "E", "N", "D", "Y"], { col: 0, row: 0 }, 2),
  ...layoutWord(["P", "R", "A", "T", "A", "M", "A"], { col: 0, row: 8 }, 2),
].map(toBlocks);

function Letter({ blocks }: { blocks: Block[] }) {
  return (
    <motion.g whileHover={{ y: -10 }} transition={{ type: "spring", stiffness: 260, damping: 18 }}>
      {blocks.map(({ key, top, sides, edges }) => (
        <g key={key}>
          {sides.map((d) => (
            <path key={d} d={d} fill="var(--background)" />
          ))}
          <path d={top} fill="var(--letter)" />
          <path d={top} fill="url(#iso-hatch)" />
          <path d={edges} fill="none" stroke="var(--line)" />
          <path d={edges} fill="none" stroke="url(#iso-light)" strokeWidth="1.5" />
        </g>
      ))}
    </motion.g>
  );
}

/** The full name as a technical drawing. A light on the edges follows the cursor. */
export function IsoLetters({ className }: { className?: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const reduced = useReducedMotion();
  const lightX = useMotionValue(470);
  const lightY = useMotionValue(230);
  const cx = useSpring(lightX, { stiffness: 140, damping: 24 });
  const cy = useSpring(lightY, { stiffness: 140, damping: 24 });

  function follow(event: React.PointerEvent) {
    if (reduced || !svg.current) return;
    const box = svg.current.getBoundingClientRect();
    lightX.set(((event.clientX - box.left) / box.width) * WIDTH);
    lightY.set(((event.clientY - box.top) / box.height) * HEIGHT);
  }

  return (
    <svg
      ref={svg}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      aria-hidden
      onPointerMove={follow}
      className={className}
    >
      <defs>
        <pattern
          id="iso-hatch"
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(30)"
        >
          <path d="M0 0V7" stroke="var(--line)" strokeOpacity="0.75" />
        </pattern>
        <motion.radialGradient id="iso-light" gradientUnits="userSpaceOnUse" r="170" cx={cx} cy={cy}>
          <stop offset="0" stopColor="var(--foreground)" />
          <stop offset="1" stopColor="var(--foreground)" stopOpacity="0" />
        </motion.radialGradient>
      </defs>
      <g stroke="var(--line)" strokeOpacity="0.55" strokeDasharray="3 4">
        <path d="M-900 -412L1668 1070M1668 -476L-900 1006M-900 -232L1668 1250" />
      </g>
      {letters.map((blocks, index) => (
        <Letter key={index} blocks={blocks} />
      ))}
    </svg>
  );
}
