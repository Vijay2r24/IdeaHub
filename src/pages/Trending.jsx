import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TrendingUp, ArrowRight, Heart, MessageCircle } from 'lucide-react';
import UserAvatar from '../components/UserAvatar';
import IdeaGrid from '../components/IdeaGrid';
import { useIdeas } from '../hooks/useIdeas';

function formatNumber(num) {
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num;
}

export default function Trending() {
  const { getTrendingIdeas, filterIdeas } = useIdeas();
  const trending = getTrendingIdeas();
  const top5 = trending.slice(0, 5);
  const featured = top5[0];
  const weeklyTrending = filterIdeas({ sort: 'Trending' }).slice(0, 8);

  return (
    <div className="pt-24 pb-24 md:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-8 h-8 text-accent-purple" />
            <h1 className="text-3xl md:text-4xl font-bold text-navy-900 dark:text-white font-display">
              Ideas Everyone Is Talking About
            </h1>
          </div>
          <p className="text-slate-500 dark:text-slate-400">
            The most popular ideas on Idea Hub right now
          </p>
        </motion.div>

        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-12"
          >
            <Link to={`/idea/${featured.id}`} className="block group">
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-navy-900 to-navy-800 border border-navy-700">
                <div className="absolute top-6 left-6 z-10">
                  <span className="text-6xl md:text-8xl font-black text-white/10 font-display">#1</span>
                </div>
                <div className="grid md:grid-cols-2 gap-0">
                  {featured.image && (
                    <div className="h-64 md:h-80 overflow-hidden">
                      <img
                        src={featured.image}
                        alt={featured.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div className="p-8 md:p-10 flex flex-col justify-center relative">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent-purple/20 text-purple-300 text-xs font-medium w-fit mb-4">
                      <TrendingUp className="w-3 h-3" /> Trending #1
                    </span>
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 font-display group-hover:text-purple-300 transition-colors">
                      {featured.title}
                    </h2>
                    <p className="text-slate-300 mb-6 line-clamp-3">{featured.description}</p>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <UserAvatar src={featured.creator.avatar} name={featured.creator.name} size="sm" />
                        <span className="text-sm text-slate-300">{featured.creator.name}</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-slate-400">
                        <span className="flex items-center gap-1"><Heart className="w-4 h-4" /> {formatNumber(featured.upvotes)}</span>
                        <span className="flex items-center gap-1"><MessageCircle className="w-4 h-4" /> {featured.comments}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {top5.slice(1).map((idea, i) => (
            <motion.div
              key={idea.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.05 }}
            >
              <Link to={`/idea/${idea.id}`} className="flex gap-4 p-5 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 hover:border-accent-purple/30 hover:shadow-lg transition-all group">
                <span className="text-4xl font-black text-slate-200 dark:text-navy-700 font-display flex-shrink-0 w-12">
                  #{i + 2}
                </span>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-navy-900 dark:text-white mb-1 group-hover:text-accent-purple transition-colors truncate">
                    {idea.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-2">{idea.description}</p>
                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> {formatNumber(idea.upvotes)}</span>
                    <span>{idea.category}</span>
                  </div>
                </div>
                {idea.image && (
                  <img src={idea.image} alt="" className="w-20 h-20 rounded-xl object-cover flex-shrink-0 hidden sm:block" />
                )}
              </Link>
            </motion.div>
          ))}
        </div>

        <div>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-navy-900 dark:text-white font-display">
              Trending This Week
            </h2>
            <Link to="/explore?sort=Trending" className="flex items-center gap-1 text-sm font-medium text-accent-purple hover:underline">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <IdeaGrid ideas={weeklyTrending} />
        </div>
      </div>
    </div>
  );
}
