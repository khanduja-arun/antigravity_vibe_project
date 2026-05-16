import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Sudoku from './games/sudoku/Sudoku';
import Hanjie from './games/hanjie/Hanjie';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/play/sudoku" element={<Sudoku />} />
            <Route path="/play/hanjie" element={<Hanjie />} />
          </Routes>
        </main>
        <footer className="py-6 text-center text-slate-500 text-sm border-t border-slate-700/50 mt-8">
          <p>&copy; {new Date().getFullYear()} developed using antigravity by AK</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
