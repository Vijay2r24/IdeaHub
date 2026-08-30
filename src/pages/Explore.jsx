import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import IdeaGrid from '../components/IdeaGrid';
import { useIdeas } from '../hooks/useIdeas';

const ALL_CATEGORIES = [
  'Technology', 'Education', 'Business', 'Health', 'Environment',
  'Entertainment', 'Social Impact', 'Artificial Intelligence', 'Finance',
  'Lifestyle', 'Agriculture', 'Creativity', 'Smart Cities',
];

export default function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { filterIdeas } = useIdeas();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'Newest');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const params = {};
    if (search) params.search = search;
    if (sort !== 'Newest') params.sort = sort;
    if (category !== 'All') params.category = category;
    setSearchParams(params, { replace: true });
  }, [search, sort, category, setSearchParams]);

  const ideas = filterIdeas({ search, category, sort });

  return (
    <div className="pt-24 pb-24 md:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-navy-900 dark:text-white font-display mb-2">
            Explore Ideas
          </h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl">
            Discover thoughts, concepts, and possibilities from people around the world.
          </p>
        </motion.div>

        <div className="mb-8">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search ideas..."
            className="max-w-2xl mb-6"
          />
          <FilterBar
            sort={sort}
            onSortChange={setSort}
            category={category}
            onCategoryChange={setCategory}
            categories={ALL_CATEGORIES}
          />
        </div>

        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
          {ideas.length} {ideas.length === 1 ? 'idea' : 'ideas'} found
        </p>

        <IdeaGrid ideas={ideas} loading={loading} />
      </div>
    </div>
  );
}
