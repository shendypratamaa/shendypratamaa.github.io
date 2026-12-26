/** Five-row pixel letters, shared by the logo and the drawing at the top of the page. */
const glyphs = {
  A: ["####", "#..#", "####", "#..#", "#..#"],
  D: ["###.", "#..#", "#..#", "#..#", "###."],
  E: ["####", "#...", "###.", "#...", "####"],
  H: ["#..#", "#..#", "####", "#..#", "#..#"],
  M: ["#####", "#.#.#", "#.#.#", "#.#.#", "#...#"],
  N: ["#..#", "##.#", "#.##", "#..#", "#..#"],
  P: ["####", "#..#", "####", "#...", "#..."],
  R: ["####", "#..#", "###.", "#..#", "#..#"],
  S: ["####", "#...", "####", "...#", "####"],
  T: ["#####", "..#..", "..#..", "..#..", "..#.."],
  Y: ["#...#", "#...#", "#####", "..#..", "..#.."],
} as const;

export type Glyph = keyof typeof glyphs;
export type Cell = { col: number; row: number };

/** One list of cells per letter, with empty columns between letters. */
export function layoutWord(word: readonly Glyph[], start: Cell, gap: number): Cell[][] {
  let left = start.col;
  return word.map((letter) => {
    const rows: readonly string[] = glyphs[letter];
    const cells = rows.flatMap((line, row) =>
      [...line].flatMap((mark, col) => (mark === "#" ? [{ col: left + col, row: start.row + row }] : [])),
    );
    left += rows[0].length + gap;
    return cells;
  });
}
