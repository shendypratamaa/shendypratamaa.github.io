import { layoutWord } from "@/lib/pixel-font";

const cells = layoutWord(["S", "P"], { col: 0, row: 0 }, 1).flat();

export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 9 5" shapeRendering="crispEdges" aria-hidden className={className} fill="currentColor">
      {cells.map(({ col, row }) => (
        <rect key={`${col}-${row}`} x={col} y={row} width="1" height="1" />
      ))}
    </svg>
  );
}
