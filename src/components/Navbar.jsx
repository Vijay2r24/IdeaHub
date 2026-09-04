import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lightbulb, Sun, Moon, Sparkles } from 'lucide-react';
import Button from './Button';
import { useTheme } from '../context/ThemeContext';
import { LOGO_SRC, ROUTES } from '../constants';
import { T_BRAND, T_NAVBAR } from '../translations';

function AnimatedSubmitIcon({ size = 'sm' }) {
  const iconSize = size === 'lg' ? 'w-6 h-6' : 'w-4 h-4';
  return (
    <motion.div
      animate={{ scale: [1, 1.2, 1], rotate: [0, 12, -12, 0] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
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
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label={T_NAVBAR.ARIA_LABEL}>
          <div className="flex items-center justify-between h-16">
            <Link to={ROUTES.HOME} className="group flex items-center gap-2 flex-shrink-0 min-w-0" aria-label={T_NAVBAR.ARIA_HOME}>
              <div className="relative flex-shrink-0">
                <img src={LOGO_SRC} alt={T_BRAND.LOGO_ALT} className="h-10 sm:h-14 w-auto transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div className="flex flex-col leading-none min-w-0">
                <span className="font-bold text-sm sm:text-base tracking-[0.06em] bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent truncate">
                  {T_BRAND.APP_NAME}
                </span>
                <span className="hidden sm:block text-sm font-semibold tracking-[0.08em] font-lucida logo_sub mt-0.5" style={{ color: '#ff6247' }}>
                  {T_BRAND.APP_TAGLINE}
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple"
                aria-label={isDark ? T_NAVBAR.ARIA_THEME_DARK : T_NAVBAR.ARIA_THEME_LIGHT}
              >
                {isDark ? <Sun className="w-5 h-5 text-slate-300" /> : <Moon className="w-5 h-5 text-slate-600" />}
              </button>

              <Link to={ROUTES.SUBMIT}>
                <Button size="sm" className="gap-2 shadow-md shadow-purple-500/20">
                  <AnimatedSubmitIcon size="sm" />
                  <span className="hidden sm:inline">{T_NAVBAR.SUBMIT_LABEL}</span>
                  <span className="sm:hidden">{T_NAVBAR.SUBMIT_LABEL_SHORT}</span>
                </Button>
              </Link>
            </div>
          </div>
        </nav>
      </header>

      <nav
        className="fixed bottom-0 left-0 right-0 z-50 sm:hidden glass-nav border-t border-slate-200 dark:border-navy-700"
        aria-label={T_NAVBAR.MOBILE_NAV_ARIA}
      >
        <div className="flex items-center justify-around h-16 px-4">
          <Link to={ROUTES.HOME} className={`flex flex-col items-center gap-0.5 min-w-[72px] py-1 ${ location.pathname === ROUTES.HOME ? 'text-accent-purple' : 'text-slate-500' }`}>
            <Lightbulb className="w-5 h-5" />
            <span className="text-[10px] font-medium">{T_NAVBAR.MOBILE_IDEAS_LABEL}</span>
          </Link>
          <Link to={ROUTES.SUBMIT} className="-mt-5" aria-label={T_NAVBAR.SUBMIT_LABEL}>
            <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }} animate={{ y: [0, -3, 0] }} transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }} className="w-14 h-14 rounded-full bg-gradient-to-r from-accent-purple via-purple-600 to-accent-blue flex items-center justify-center shadow-lg shadow-purple-500/40 border border-white/20">
              <AnimatedSubmitIcon size="lg" />
            </motion.div>
          </Link>
          <Link to={ROUTES.SUBMIT} className={`flex flex-col items-center gap-0.5 min-w-[72px] py-1 ${ location.pathname === ROUTES.SUBMIT ? 'text-accent-purple' : 'text-slate-500' }`}>
            <Sparkles className="w-5 h-5" />
            <span className="text-[10px] font-medium">{T_NAVBAR.MOBILE_SHARE_LABEL}</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
