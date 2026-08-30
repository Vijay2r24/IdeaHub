import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lightbulb, Sun, Moon, Plus, Home } from 'lucide-react';
import Button from './Button';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { toggleTheme, isDark } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass-nav shadow-sm' : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2.5 group" aria-label="IDEA HUB Home">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center shadow-lg shadow-purple-500/25 group-hover:scale-105 transition-transform">
                <Lightbulb className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-navy-900 dark:text-white font-display tracking-tight">
                IDEA HUB
              </span>
            </Link>

            <div className="flex items-center gap-2">
              <Link
                to="/"
                className={`hidden sm:block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === '/'
                    ? 'text-accent-purple bg-accent-purple/10'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800'
                }`}
              >
                Home
              </Link>

              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple"
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {isDark ? <Sun className="w-5 h-5 text-slate-300" /> : <Moon className="w-5 h-5 text-slate-600" />}
              </button>

              <Link to="/submit">
                <Button size="sm">
                  <Plus className="w-4 h-4" />
                  <span className="hidden sm:inline">Submit Idea</span>
                  <span className="sm:hidden">Submit</span>
                </Button>
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile bottom nav */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-50 sm:hidden glass-nav border-t border-slate-200 dark:border-navy-700"
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-around h-16 px-4">
          <Link
            to="/"
            className={`flex flex-col items-center gap-0.5 min-w-[72px] py-1 ${
              location.pathname === '/' ? 'text-accent-purple' : 'text-slate-500'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[10px] font-medium">Home</span>
          </Link>

          <Link to="/submit" className="-mt-5" aria-label="Submit idea">
            <div className="w-14 h-14 rounded-full bg-gradient-to-r from-accent-purple to-accent-blue flex items-center justify-center shadow-lg shadow-purple-500/30">
              <Plus className="w-6 h-6 text-white" />
            </div>
          </Link>

          <Link
            to="/submit"
            className={`flex flex-col items-center gap-0.5 min-w-[72px] py-1 ${
              location.pathname === '/submit' ? 'text-accent-purple' : 'text-slate-500'
            }`}
          >
            <Lightbulb className="w-5 h-5" />
            <span className="text-[10px] font-medium">Share</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
