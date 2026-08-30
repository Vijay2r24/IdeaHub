import { motion } from 'framer-motion';
import CategoryCard from '../components/CategoryCard';
import { CATEGORIES } from '../data/ideas';
import { useIdeas } from '../hooks/useIdeas';

export default function Categories() {
  const { getCategoryCount } = useIdeas();

  return (
    <div className="pt-24 pb-24 md:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-navy-900 dark:text-white font-display mb-2">
            Browse by Category
          </h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl">
            Explore ideas organized by topic. Find inspiration in the areas that matter most to you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {CATEGORIES.map((category, index) => (
            <CategoryCard
              key={category.id}
              category={category}
              count={getCategoryCount(category.name)}
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
