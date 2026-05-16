import { Link } from 'react-router-dom';
import { Grid3X3, Grid } from 'lucide-react';

const games = [
  {
    id: 'sudoku',
    name: 'Sudoku',
    description: 'The classic number placement puzzle. Fill the 9x9 grid with digits 1-9.',
    icon: Grid3X3,
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'hanjie',
    name: 'Hanjie (Nonogram)',
    description: 'Picture logic puzzle. Color the cells according to numeric clues to reveal a hidden picture.',
    icon: Grid,
    color: 'from-purple-500 to-pink-500'
  }
];

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-extrabold mb-4">Choose Your Challenge</h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Train your brain with our collection of premium logic puzzles.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {games.map((game) => {
          const Icon = game.icon;
          return (
            <Link key={game.id} to={`/play/${game.id}`} className="group relative block">
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${game.color} opacity-0 group-hover:opacity-100 transition duration-500 rounded-2xl blur`}></div>
              <div className="relative card flex flex-col items-center text-center h-full hover:-translate-y-1 transition-transform duration-300">
                <div className={`p-4 rounded-full bg-gradient-to-br ${game.color} mb-6 shadow-lg`}>
                  <Icon className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold mb-3">{game.name}</h2>
                <p className="text-slate-400">{game.description}</p>
                
                <div className="mt-8 px-6 py-2 rounded-full bg-slate-800 text-sm font-semibold group-hover:bg-slate-700 transition-colors">
                  Play Now
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
