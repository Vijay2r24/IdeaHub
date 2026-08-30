import { motion } from 'framer-motion';

const SORT_OPTIONS = ['All', 'Trending', 'Newest', 'Most Discussed', 'Most Upvoted', 'Most Viewed'];

export default function FilterBar({ sort, onSortChange, category, onCategoryChange, categories = [] }) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Sort options">
        {SORT_OPTIONS.map((option) => (
          <motion.button
            key={option}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSortChange(option === 'All' ? 'Newest' : option)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              (option === 'All' && sort === 'Newest') || sort === option
                ? 'bg-gradient-to-r from-accent-purple to-accent-blue text-white shadow-md'
                : 'bg-white dark:bg-navy-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-navy-700 hover:border-accent-purple/50'
            }`}
          >
            {option}
          </motion.button>
        ))}
      </div>

      {categories.length > 0 && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Category filter">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => onCategoryChange('All')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              category === 'All'
                ? 'bg-navy-900 dark:bg-white text-white dark:text-navy-900'
                : 'bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-navy-700'
            }`}
          >
            All Categories
          </motion.button>
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileTap={{ scale: 0.95 }}
              onClick={() => onCategoryChange(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                category === cat
                  ? 'bg-navy-900 dark:bg-white text-white dark:text-navy-900'
                  : 'bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-navy-700'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>
      )}
    </div>
  );
}
