import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function CategoryCard({ category, count, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -4, scale: 1.02 }}
    >
      <Link
        to={`/explore?category=${encodeURIComponent(category.name)}`}
        className="block p-6 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 hover:border-accent-purple/30 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300 group"
      >
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}>
          {category.icon}
        </div>
        <h3 className="text-lg font-semibold text-navy-900 dark:text-white mb-1 font-display">
          {category.name}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {count} {count === 1 ? 'idea' : 'ideas'}
        </p>
      </Link>
    </motion.div>
  );
}
