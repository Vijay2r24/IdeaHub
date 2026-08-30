import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Gift } from 'lucide-react';
import Button from '../components/Button';
import UserSubmittedIdeas from '../components/UserSubmittedIdeas';
import { useIdeas } from '../hooks/useIdeas';

const FLOATING_CARDS = [
  { label: 'AI-powered education', x: '10%', y: '15%', delay: 0 },
  { label: 'Sustainable cities', x: '75%', y: '10%', delay: 1 },
  { label: 'Future of healthcare', x: '85%', y: '45%', delay: 2 },
  { label: 'Smart farming', x: '5%', y: '55%', delay: 0.5 },
  { label: 'Creator economy', x: '70%', y: '70%', delay: 1.5 },
  { label: 'Community projects', x: '20%', y: '80%', delay: 2.5 },
];

const ORBIT_NODES = ['AI', 'Education', 'Business', 'Environment', 'Health', 'Creativity'];

function IdeaUniverse() {
  return (
    <div className="relative w-full aspect-square max-w-lg mx-auto">
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.05, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="w-24 h-24 rounded-full bg-gradient-to-br from-accent-purple to-accent-blue shadow-2xl shadow-purple-500/40 flex items-center justify-center z-10"
        >
          <Sparkles className="w-10 h-10 text-white" />
        </motion.div>
      </div>

      {ORBIT_NODES.map((node, i) => {
        const angle = (i / ORBIT_NODES.length) * 2 * Math.PI - Math.PI / 2;
        const radius = 42;
        const x = 50 + radius * Math.cos(angle);
        const y = 50 + radius * Math.sin(angle);

        return (
          <motion.div
            key={node}
            className="absolute"
            style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.3 }}
          >
            <div className="px-3 py-1.5 rounded-full glass text-xs font-medium text-navy-900 dark:text-white border border-slate-200/50 dark:border-navy-600/50 shadow-sm whitespace-nowrap">
              {node}
            </div>
          </motion.div>
        );
      })}

      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
        <circle cx="50%" cy="50%" r="42%" fill="none" stroke="url(#gradient)" strokeWidth="1" strokeDasharray="8 8" opacity="0.2" />
      </svg>

      {FLOATING_CARDS.map((card) => (
        <motion.div
          key={card.label}
          className="absolute hidden lg:block"
          style={{ left: card.x, top: card.y }}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: card.delay }}
        >
          <div className="px-3 py-2 rounded-xl glass text-xs font-medium text-slate-600 dark:text-slate-300 border border-slate-200/50 dark:border-navy-600/50 shadow-md max-w-[140px]">
            {card.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default function Home() {
  const { getSubmittedIdeas } = useIdeas();
  const submittedIdeas = getSubmittedIdeas();

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center pt-20 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-purple-50 dark:from-navy-950 dark:via-navy-900 dark:to-navy-950" />
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              data-aos="fade-right"
            >
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-purple/10 text-accent-purple text-xs font-semibold tracking-wider uppercase">
                  <Sparkles className="w-3.5 h-3.5" />
                  The place for big ideas
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-semibold">
                  <Gift className="w-3.5 h-3.5" />
                  Z-Cat Rewards Eligible
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy-900 dark:text-white leading-tight mb-6 font-display">
                Your next great idea deserves to be{' '}
                <span className="gradient-text">heard.</span>
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-4 max-w-lg leading-relaxed">
                Thank you for sharing your idea! Our team will review it, and selected ideas may be eligible for a Z-Cat Money Reward / Prize.
              </p>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-500 mb-8">
                Share. Discover. Connect. Build.
              </p>
              <Link to="/submit">
                <Button size="lg" className="w-full sm:w-auto">
                  Share Your Idea
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              data-aos="fade-left"
            >
              <IdeaUniverse />
            </motion.div>
          </div>
        </div>
      </section>

      {/* User Submitted Ideas */}
      <section className="py-16 md:py-24 bg-slate-50/50 dark:bg-navy-900/30" data-aos="fade-up">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
            data-aos="fade-up"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 rounded-full bg-accent-purple/10 text-accent-purple text-xs font-semibold mb-4"
            >
              {submittedIdeas.length} {submittedIdeas.length === 1 ? 'Idea' : 'Ideas'} Submitted
            </motion.span>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 dark:text-white font-display mb-2">
              Shared Ideas
            </h2>
            <p className="text-slate-500 dark:text-slate-400">
              Ideas submitted by people like you — reviewed by our team for Z-Cat Money Rewards & Prizes
            </p>
          </motion.div>

          <UserSubmittedIdeas ideas={submittedIdeas} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20" data-aos="zoom-in">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-12 rounded-3xl bg-gradient-to-br from-navy-900 to-navy-800 dark:from-navy-800 dark:to-navy-900 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-accent-purple/20 to-accent-blue/20" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-semibold mb-4">
                <Gift className="w-3.5 h-3.5" /> Z-Cat Money Reward / Prize Opportunity
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-display">
                Have an idea worth sharing?
              </h2>
              <p className="text-slate-300 mb-8 max-w-lg mx-auto">
                Thank you for sharing your idea! Our team will review it, and selected ideas may be eligible for a Z-Cat Money Reward / Prize.
              </p>
              <Link to="/submit">
                <Button size="lg">
                  Submit Your Idea
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
