import { useState, useEffect, useCallback, Fragment } from 'react';
import { generateHanjie, HanjieBoard, HanjieHints } from './hanjieLogic';
import { RotateCcw } from 'lucide-react';

export default function Hanjie() {
  const [size, setSize] = useState<number>(5); // 5x5 easy, 10x10 medium
  const [solution, setSolution] = useState<HanjieBoard>([]);
  const [rowHints, setRowHints] = useState<HanjieHints>([]);
  const [colHints, setColHints] = useState<HanjieHints>([]);
  
  // 0 = empty, 1 = filled, 2 = crossed
  const [board, setBoard] = useState<number[][]>([]);
  
  const startNewGame = useCallback(() => {
    const { solution: newSolution, rowHints: newRowHints, colHints: newColHints } = generateHanjie(size);
    setSolution(newSolution);
    setRowHints(newRowHints);
    setColHints(newColHints);
    setBoard(Array(size).fill(0).map(() => Array(size).fill(0)));
  }, [size]);

  useEffect(() => {
    startNewGame();
  }, [startNewGame]);

  const handleCellClick = (r: number, c: number, rightClick: boolean = false) => {
    setBoard(prev => {
      const newBoard = prev.map(row => [...row]);
      const current = newBoard[r][c];
      
      if (rightClick) {
        newBoard[r][c] = current === 2 ? 0 : 2;
      } else {
        newBoard[r][c] = current === 1 ? 0 : 1;
      }
      return newBoard;
    });
  };

  if (board.length === 0) return null;

  // Check if player's filled cells exactly match the solution
  let isComplete = false;
  if (solution.length > 0) {
    isComplete = board.every((row, r) => 
      row.every((cell, c) => (cell === 1 && solution[r][c] === 1) || (cell !== 1 && solution[r][c] === 0))
    );
  }

  // Calculate max hint lengths for styling grid
  const maxRowHints = Math.max(...rowHints.map(h => h.length));
  const maxColHints = Math.max(...colHints.map(h => h.length));

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 flex flex-col items-center">
      <div className="w-full flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Hanjie</h1>
        <div className="flex gap-4 items-center">
          <select 
            className="bg-surface border border-slate-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary"
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
          >
            <option value={5}>5x5 (Easy)</option>
            <option value={10}>10x10 (Medium)</option>
            <option value={15}>15x15 (Hard)</option>
          </select>
          <button onClick={startNewGame} className="btn btn-secondary flex items-center gap-2 text-sm">
            <RotateCcw className="w-4 h-4" /> New Game
          </button>
        </div>
      </div>

      {isComplete && (
        <div className="mb-8 p-4 bg-green-500/20 border border-green-500/50 rounded-xl text-green-400 text-center w-full animate-bounce">
          <h2 className="text-xl font-bold">Congratulations!</h2>
          <p>You revealed the picture.</p>
        </div>
      )}

      <p className="mb-4 text-slate-400 text-sm">Left click to fill. Right click to cross out.</p>

      <div className="card p-4 overflow-x-auto flex justify-center w-full select-none" onContextMenu={(e) => e.preventDefault()}>
        <div 
          className="grid border-t-2 border-l-2 border-slate-600 bg-slate-800 w-max" 
          style={{ gridTemplateColumns: `${maxRowHints * 1.5}rem repeat(${size}, min-content)` }}
        >
          {/* Top-left empty corner */}
          <div className="border-b-2 border-slate-600 border-r-2" />

          {/* Column Hints */}
          {colHints.map((hints, c) => (
            <div 
              key={`col-${c}`} 
              className={`w-8 sm:w-10 md:w-12 flex flex-col justify-end items-center pb-2 border-b-2 border-slate-600 border-r border-slate-700 ${c % 5 === 4 ? 'border-r-2 border-r-slate-500' : ''}`}
              style={{ height: `${maxColHints * 1.5}rem` }}
            >
              {hints.map((hint, i) => (
                <div key={i} className="text-xs sm:text-sm font-semibold text-slate-300 leading-tight">
                  {hint}
                </div>
              ))}
            </div>
          ))}

          {/* Rows */}
          {board.map((row, r) => (
            <Fragment key={`row-${r}`}>
              {/* Row Hint */}
              <div 
                className={`flex justify-end items-center pr-2 border-r-2 border-slate-600 border-b border-slate-700 ${r % 5 === 4 ? 'border-b-2 border-b-slate-500' : ''}`}
              >
                {rowHints[r].map((hint, i) => (
                  <span key={i} className="text-xs sm:text-sm font-semibold text-slate-300 ml-1.5">
                    {hint}
                  </span>
                ))}
              </div>

              {/* Cells */}
              {row.map((cell, c) => {
                let bgClass = 'bg-surface hover:bg-slate-700/50';
                if (cell === 1) bgClass = 'bg-primary';
                
                return (
                  <div 
                    key={`cell-${r}-${c}`}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      if (e.button === 0) handleCellClick(r, c, false);
                      if (e.button === 2) handleCellClick(r, c, true);
                    }}
                    onContextMenu={(e) => e.preventDefault()}
                    className={`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 flex items-center justify-center cursor-pointer transition-colors duration-75 border-b border-r border-slate-700 ${c % 5 === 4 ? 'border-r-2 border-r-slate-500' : ''} ${r % 5 === 4 ? 'border-b-2 border-b-slate-500' : ''} ${bgClass}`}
                  >
                    {cell === 2 && <span className="text-slate-500 font-bold text-xs sm:text-sm md:text-base">X</span>}
                  </div>
                );
              })}
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
