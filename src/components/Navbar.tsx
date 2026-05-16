import { Link } from 'react-router-dom';
import { Puzzle } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="border-b border-slate-700/50 bg-surface/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Puzzle className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              PuzzleHub
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
