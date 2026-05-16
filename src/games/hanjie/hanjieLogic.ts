export type HanjieBoard = number[][]; // 1 for filled, 0 for empty
export type HanjieHints = number[][]; // Array of clue arrays

export function computeHints(line: number[]): number[] {
  const hints: number[] = [];
  let count = 0;
  for (const cell of line) {
    if (cell === 1) {
      count++;
    } else if (count > 0) {
      hints.push(count);
      count = 0;
    }
  }
  if (count > 0) hints.push(count);
  return hints.length > 0 ? hints : [0];
}

export function generateHanjie(size: number = 5): { solution: HanjieBoard, rowHints: HanjieHints, colHints: HanjieHints } {
  // Generate a random board, ensuring there's at least some filled cells
  const solution: HanjieBoard = Array(size).fill(0).map(() => 
    Array(size).fill(0).map(() => Math.random() > 0.4 ? 1 : 0)
  );

  const rowHints: HanjieHints = [];
  const colHints: HanjieHints = [];

  // Compute row hints
  for (let r = 0; r < size; r++) {
    rowHints.push(computeHints(solution[r]));
  }

  // Compute column hints
  for (let c = 0; c < size; c++) {
    const colData = [];
    for (let r = 0; r < size; r++) {
      colData.push(solution[r][c]);
    }
    colHints.push(computeHints(colData));
  }

  return { solution, rowHints, colHints };
}
