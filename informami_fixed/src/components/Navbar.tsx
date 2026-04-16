import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Bookmark, Map as MapIcon, Home, Newspaper } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CATEGORIES } from '../types';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Homepage', path: '/', icon: Home },
    { name: 'Mappa', path: '/mappa', icon: MapIcon },
    { name: 'Salvati', path: '/salvati', icon: Bookmark },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2">
            <Newspaper className="w-8 h-8 text-stone-900" />
            <span className="text-2xl font-bold tracking-tighter text-stone-900">INFORMAMI</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-stone-600 ${
                  location.pathname === link.path ? 'text-stone-900 underline underline-offset-4' : 'text-stone-500'
                }`}
              >
                <link.icon className="w-4 h-4" />
                {link.name}
              </Link>
            ))}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-stone-600 hover:text-stone-900"
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Categories Bar (Desktop) */}
      <div className="hidden md:block border-t border-stone-100 bg-stone-50/50">
        <div className="max-w-7xl mx-auto px-4 overflow-x-auto">
          <div className="flex space-x-6 py-2">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat}
                to={`/categoria/${cat}`}
                className="text-xs font-semibold uppercase tracking-widest text-stone-500 hover:text-stone-900 whitespace-nowrap transition-colors"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-stone-200 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 text-lg font-medium text-stone-900"
                >
                  <link.icon className="w-5 h-5" />
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-stone-100">
                <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">Categorie</p>
                <div className="grid grid-cols-2 gap-2">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat}
                      to={`/categoria/${cat}`}
                      onClick={() => setIsOpen(false)}
                      className="text-sm text-stone-600 hover:text-stone-900"
                    >
                      {cat}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
