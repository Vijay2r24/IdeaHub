import { motion } from 'framer-motion';
import { TrendingUp, Lightbulb, MessageCircle, Eye } from 'lucide-react';

const icons = {
  ideas: Lightbulb,
  upvotes: TrendingUp,
  comments: MessageCircle,
  views: Eye,
};

const colors = {
  purple: 'from-purple-500/10 to-purple-500/5 border-purple-500/20 text-purple-600 dark:text-purple-400',
  blue: 'from-blue-500/10 to-blue-500/5 border-blue-500/20 text-blue-600 dark:text-blue-400',
  cyan: 'from-cyan-500/10 to-cyan-500/5 border-cyan-500/20 text-cyan-600 dark:text-cyan-400',
  green: 'from-green-500/10 to-green-500/5 border-green-500/20 text-green-600 dark:text-green-400',
};

export default function StatCard({ label, value, icon, color = 'purple', delay = 0 }) {
  const Icon = icons[icon] || Lightbulb;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={`p-5 rounded-2xl border bg-gradient-to-br ${colors[color]} backdrop-blur-sm`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-slate-600 dark:text-slate-400">{label}</span>
        <Icon className="w-5 h-5 opacity-60" />
      </div>
      <p className="text-2xl font-bold text-navy-900 dark:text-white font-display">{value}</p>
    </motion.div>
  );
}
