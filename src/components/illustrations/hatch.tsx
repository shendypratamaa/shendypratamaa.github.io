/** Diagonal hatching for line drawings. Use it as fill="url(#id)". */
export function Hatch({ id, gap = 8 }: { id: string; gap?: number }) {
  return (
    <pattern id={id} width={gap} height={gap} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <path d={`M0 0V${gap}`} stroke="var(--line)" />
    </pattern>
  );
}
