import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lightbulb, Sun, Moon, Sparkles } from 'lucide-react';
import Button from './Button';
import { useTheme } from '../context/ThemeContext';

function AnimatedSubmitIcon({ size = 'sm' }) {
  const iconSize = size === 'lg' ? 'w-6 h-6' : 'w-4 h-4';
  return (
    <motion.div
      animate={{
        scale: [1, 1.2, 1],
        rotate: [0, 12, -12, 0],
      }}
      transition={{
        duration: 2.5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className="relative flex items-center justify-center shrink-0"
    >
      <Sparkles className={`${iconSize} text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.8)]`} />
    </motion.div>
  );
}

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
            <Link to="/" className="group flex items-center gap-2 flex-shrink-0" aria-label="IDEA HUB Home">
              <div className="relative">
                <img
                  src="/b2y-logo.png"
                  alt="B2Y Infy Solutions"
                  className="h-9 w-auto transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-bold text-sm sm:text-base tracking-[0.06em] bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  IDEA HUB
                </span>
                <span className="text-sm font-semibold tracking-[0.08em] font-lucida logo_sub mt-0.5" style={{ color: "#ff6247" }}>
                  you Believe We Achieve
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple"
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {isDark ? <Sun className="w-5 h-5 text-slate-300" /> : <Moon className="w-5 h-5 text-slate-600" />}
              </button>

              <Link to="/submit">
                <Button size="sm" className="gap-2 shadow-md shadow-purple-500/20">
                  <AnimatedSubmitIcon size="sm" />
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
            <Lightbulb className="w-5 h-5" />
            <span className="text-[10px] font-medium">Ideas</span>
          </Link>

          <Link to="/submit" className="-mt-5" aria-label="Submit idea">
            <motion.div
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-14 h-14 rounded-full bg-gradient-to-r from-accent-purple via-purple-600 to-accent-blue flex items-center justify-center shadow-lg shadow-purple-500/40 border border-white/20"
            >
              <AnimatedSubmitIcon size="lg" />
            </motion.div>
          </Link>

          <Link
            to="/submit"
            className={`flex flex-col items-center gap-0.5 min-w-[72px] py-1 ${
              location.pathname === '/submit' ? 'text-accent-purple' : 'text-slate-500'
            }`}
          >
            <Sparkles className="w-5 h-5" />
            <span className="text-[10px] font-medium">Share</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
