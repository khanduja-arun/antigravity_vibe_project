import { useState, useEffect, useCallback } from 'react';
import { generateSudoku, SudokuBoard } from './sudokuLogic';
import { RotateCcw } from 'lucide-react';

export default function Sudoku() {
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [puzzle, setPuzzle] = useState<SudokuBoard>([]);
  const [board, setBoard] = useState<SudokuBoard>([]);
  const [solution, setSolution] = useState<SudokuBoard>([]);
  const [selectedCell, setSelectedCell] = useState<{ r: number, c: number } | null>(null);
  const [errors, setErrors] = useState<{ r: number, c: number }[]>([]);

  const startNewGame = useCallback(() => {
    const { puzzle: newPuzzle, solution: newSolution } = generateSudoku(difficulty);
    setPuzzle(newPuzzle.map(r => [...r]));
    setBoard(newPuzzle.map(r => [...r]));
    setSolution(newSolution);
    setSelectedCell(null);
    setErrors([]);
  }, [difficulty]);

  useEffect(() => {
    startNewGame();
  }, [startNewGame]);

  const handleCellClick = (r: number, c: number) => {
    setSelectedCell({ r, c });
  };

  const handleInput = useCallback((num: number) => {
    if (!selectedCell) return;
    const { r, c } = selectedCell;
    
    // Don't allow changing original puzzle clues
    if (puzzle[r][c] !== 0) return;

    const newBoard = board.map(row => [...row]);
    newBoard[r][c] = num;
    setBoard(newBoard);

    // Check if the input is incorrect
    if (num !== 0 && num !== solution[r][c]) {
      setErrors(prev => {
        if (!prev.find(e => e.r === r && e.c === c)) {
          return [...prev, { r, c }];
        }
        return prev;
      });
    } else {
      setErrors(prev => prev.filter(e => !(e.r === r && e.c === c)));
    }
  }, [board, puzzle, selectedCell, solution]);

  // Handle keyboard input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '1' && e.key <= '9') {
        handleInput(parseInt(e.key));
      } else if (e.key === 'Backspace' || e.key === 'Delete') {
        handleInput(0);
      } else if (e.key.startsWith('Arrow') && selectedCell) {
        let { r, c } = selectedCell;
        if (e.key === 'ArrowUp') r = Math.max(0, r - 1);
        if (e.key === 'ArrowDown') r = Math.min(8, r + 1);
        if (e.key === 'ArrowLeft') c = Math.max(0, c - 1);
        if (e.key === 'ArrowRight') c = Math.min(8, c + 1);
        setSelectedCell({ r, c });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleInput, selectedCell]);

  if (board.length === 0) return null;

  const isComplete = board.every((row, r) => row.every((cell, c) => cell === solution[r][c]));

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 flex flex-col items-center">
      <div className="w-full flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Sudoku</h1>
        <div className="flex gap-4 items-center">
          <select 
            className="bg-surface border border-slate-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as any)}
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
          <button onClick={startNewGame} className="btn btn-primary flex items-center gap-2 text-sm">
            <RotateCcw className="w-4 h-4" /> New Game
          </button>
        </div>
      </div>

      {isComplete && (
        <div className="mb-8 p-4 bg-green-500/20 border border-green-500/50 rounded-xl text-green-400 text-center w-full animate-bounce">
          <h2 className="text-xl font-bold">Congratulations!</h2>
          <p>You solved the puzzle.</p>
        </div>
      )}

      <div className="card p-2 sm:p-6 mb-8 inline-block select-none">
        <div className="grid grid-cols-9 border-2 border-slate-600 bg-slate-800">
          {board.map((row, r) => (
            row.map((cell, c) => {
              const isSelected = selectedCell?.r === r && selectedCell?.c === c;
              const isOriginal = puzzle[r][c] !== 0;
              const isError = errors.some(e => e.r === r && e.c === c);
              
              // Borders for 3x3 grids
              const borderClasses = `
                border-slate-700 border
                ${c % 3 === 2 && c !== 8 ? 'border-r-slate-500 border-r-2' : ''}
                ${r % 3 === 2 && r !== 8 ? 'border-b-slate-500 border-b-2' : ''}
              `;

              let bgClass = 'bg-surface hover:bg-slate-700/50';
              if (isSelected) bgClass = 'bg-blue-500/30';
              else if (selectedCell && (selectedCell.r === r || selectedCell.c === c || (Math.floor(selectedCell.r/3) === Math.floor(r/3) && Math.floor(selectedCell.c/3) === Math.floor(c/3)))) {
                bgClass = 'bg-slate-700'; // Highlight row/col/box
              }

              let textClass = 'text-slate-100';
              if (isOriginal) textClass = 'text-blue-400 font-bold';
              else if (isError) textClass = 'text-red-400';

              return (
                <div 
                  key={`${r}-${c}`}
                  onClick={() => handleCellClick(r, c)}
                  className={`w-8 h-8 sm:w-12 sm:h-12 md:w-14 md:h-14 flex items-center justify-center text-lg sm:text-xl md:text-2xl cursor-pointer transition-colors ${borderClasses} ${bgClass} ${textClass}`}
                >
                  {cell !== 0 ? cell : ''}
                </div>
              );
            })
          ))}
        </div>
      </div>

      {/* Number Pad for Mobile/Mouse users */}
      <div className="grid grid-cols-5 sm:grid-cols-9 gap-2">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
          <button 
            key={num}
            onClick={() => handleInput(num)}
            className="w-12 h-12 bg-surface hover:bg-slate-700 rounded-lg text-xl font-semibold border border-slate-700 shadow-sm transition-colors"
          >
            {num}
          </button>
        ))}
        <button 
          onClick={() => handleInput(0)}
          className="w-12 h-12 sm:col-span-1 col-span-5 bg-surface hover:bg-slate-700 rounded-lg text-sm font-semibold border border-slate-700 shadow-sm transition-colors flex items-center justify-center"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
