// A simple Sudoku generator and validator

export type SudokuBoard = number[][];

const BLANK = 0;

// Checks if a number can be placed at board[row][col]
export function isValid(board: SudokuBoard, row: number, col: number, num: number): boolean {
  for (let i = 0; i < 9; i++) {
    if (board[row][i] === num) return false;
    if (board[i][col] === num) return false;
    
    // Check 3x3 box
    const boxRow = Math.floor(row / 3) * 3 + Math.floor(i / 3);
    const boxCol = Math.floor(col / 3) * 3 + (i % 3);
    if (board[boxRow][boxCol] === num) return false;
  }
  return true;
}

function solve(board: SudokuBoard): boolean {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === BLANK) {
        for (let num = 1; num <= 9; num++) {
          if (isValid(board, row, col, num)) {
            board[row][col] = num;
            if (solve(board)) return true;
            board[row][col] = BLANK;
          }
        }
        return false; // Backtrack
      }
    }
  }
  return true;
}

export function generateSudoku(difficulty: 'easy' | 'medium' | 'hard' = 'easy'): { puzzle: SudokuBoard, solution: SudokuBoard } {
  const board: SudokuBoard = Array(9).fill(null).map(() => Array(9).fill(BLANK));
  
  // Fill diagonal 3x3 boxes first (they are independent)
  for (let i = 0; i < 9; i = i + 3) {
    const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - 0.5);
    let index = 0;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        board[i + r][i + c] = nums[index++];
      }
    }
  }
  
  solve(board);
  const solution = board.map(row => [...row]);
  const puzzle = board.map(row => [...row]);
  
  // Remove numbers based on difficulty
  const blanks = difficulty === 'easy' ? 30 : difficulty === 'medium' ? 45 : 60;
  let count = 0;
  while (count < blanks) {
    const r = Math.floor(Math.random() * 9);
    const c = Math.floor(Math.random() * 9);
    if (puzzle[r][c] !== BLANK) {
      puzzle[r][c] = BLANK;
      count++;
    }
  }
  
  return { puzzle, solution };
}
