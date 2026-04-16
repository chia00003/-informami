import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import Saved from './pages/Saved';
import MapPage from './pages/MapPage';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-stone-50 flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/categoria/:category" element={<CategoryPage />} />
            <Route path="/salvati" element={<Saved />} />
            <Route path="/mappa" element={<MapPage />} />
          </Routes>
        </main>
        <footer className="bg-white border-t border-stone-200 py-12 mt-12">
          <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
            <h2 className="text-2xl font-black tracking-tighter">INFORMAMI</h2>
            <p className="text-stone-400 text-sm">
              © {new Date().getFullYear()} Informami — Il tuo giornale digitale personale.
            </p>
            <div className="flex justify-center gap-6 text-xs font-bold uppercase tracking-widest text-stone-500">
              <a href="#" className="hover:text-stone-900">Privacy</a>
              <a href="#" className="hover:text-stone-900">Termini</a>
              <a href="#" className="hover:text-stone-900">Contatti</a>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
