import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Gift, Code2, Zap, Briefcase, Rocket, Settings, Award } from 'lucide-react';
import Button from '../components/Button';
import { ORBIT_ITEM_CONFIG, ROUTES } from '../constants';
import { T_HOME, T_ORBIT_ITEMS } from '../translations';

const ICON_MAP = { Technical: Code2, 'Non-Technical': Zap, Business: Briefcase, Product: Rocket, Process: Settings, Recognition: Award };

// Merge text from translations with style/position config from constants
const ORBIT_ITEMS = T_ORBIT_ITEMS.map((t, i) => ({ ...t, ...ORBIT_ITEM_CONFIG[i] }));

function IdeaUniverse() {
  return (
    <>
      {/* Mobile: simple grid of category pills */}
      <div className="grid grid-cols-2 gap-3 sm:hidden px-2">
        {ORBIT_ITEMS.map((item) => {
          const Icon = ICON_MAP[item.title] || Sparkles;
          return (
            <div
              key={item.title}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 shadow-md`}
            >
              <div className={`p-1.5 rounded-xl ${item.color} shrink-0`}>
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-navy-900 dark:text-white leading-none font-display">{item.title}</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-none mt-0.5">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop: full orbit diagram */}
      <div className="relative w-full aspect-square max-w-lg mx-auto hidden sm:flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-gradient-to-tr from-accent-purple/20 via-amber-500/15 to-accent-blue/20 rounded-full blur-3xl" />

        <motion.div
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="w-28 h-28 rounded-full bg-gradient-to-br from-accent-purple via-purple-600 to-accent-blue shadow-2xl shadow-purple-500/40 flex flex-col items-center justify-center z-10 text-white text-center p-2"
        >
          <Sparkles className="w-8 h-8 text-amber-300 mb-1" />
          <span className="text-[10px] font-bold tracking-widest uppercase font-display">{T_HOME.ORBIT_CENTER_LABEL}</span>
        </motion.div>

        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <linearGradient id="orbitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
          <circle cx="50%" cy="50%" r="38%" fill="none" stroke="url(#orbitGradient)" strokeWidth="1.5" strokeDasharray="6 6" opacity="0.35" />
        </svg>

        {ORBIT_ITEMS.map((item, i) => {
          const Icon = ICON_MAP[item.title] || Sparkles;
          return (
            <motion.div
              key={item.title}
              className="absolute z-20"
              style={{ left: item.x, top: item.y, transform: 'translate(-50%, -50%)' }}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, delay: i * 0.4 }}
            >
              <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white/95 dark:bg-navy-900/95 border border-slate-200/80 dark:border-navy-700/80 shadow-xl backdrop-blur-md hover:scale-105 transition-transform whitespace-nowrap">
                <div className={`p-1.5 rounded-xl ${item.color} shrink-0 flex items-center justify-center`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-navy-900 dark:text-white leading-none font-display">{item.title}</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium leading-none mt-1">{item.desc}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </>
  );
}

export default function Home() {
  return (
    <div>
      <section className="relative min-h-[85vh] flex items-center pt-20 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-purple-50 dark:from-navy-950 dark:via-navy-900 dark:to-navy-950" />
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} data-aos="fade-right">
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-purple/10 text-accent-purple text-xs font-semibold tracking-wider uppercase">
                  <Sparkles className="w-3.5 h-3.5" />
                  {T_HOME.BADGE_IDEAS}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-semibold">
                  <Gift className="w-3.5 h-3.5" />
                  {T_HOME.BADGE_ZCAT}
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy-900 dark:text-white leading-tight mb-6 font-display">
                {T_HOME.HEADING_LINE_1}{' '}
                <span className="gradient-text">{T_HOME.HEADING_HIGHLIGHT}</span>
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-4 max-w-lg leading-relaxed">
                {T_HOME.SUBTEXT}
              </p>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-500 mb-8">
                {T_HOME.TAGLINE}
              </p>
              <Link to={ROUTES.SUBMIT}>
                <Button size="lg" className="w-full sm:w-auto">
                  {T_HOME.CTA_BUTTON}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }} data-aos="fade-left">
              <IdeaUniverse />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
