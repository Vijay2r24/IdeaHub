import { motion } from 'framer-motion';
import { Heart, MessageCircle, Eye, Bookmark } from 'lucide-react';
import UserAvatar from './UserAvatar';
import { useIdeas } from '../hooks/useIdeas';

function formatNumber(num) {
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num;
}

export default function IdeaCard({ idea, index = 0 }) {
  const { toggleUpvote, toggleBookmark, isUpvoted, isBookmarked } = useIdeas();
  const upvoted = isUpvoted(idea.id);
  const bookmarked = isBookmarked(idea.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="group relative bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-700 overflow-hidden hover:shadow-xl hover:shadow-purple-500/10 hover:border-accent-purple/30 transition-all duration-300"
    >
      {idea.image && (
        <div className="block overflow-hidden h-44">
          <img
            src={idea.image}
            alt={idea.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}

      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-accent-purple/10 text-accent-purple dark:text-purple-300">
            {idea.category}
          </span>
          <button
            onClick={() => toggleBookmark(idea.id)}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple"
            aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark idea'}
          >
            <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-accent-purple text-accent-purple' : 'text-slate-400'}`} />
          </button>
        </div>

        <h3 className="text-lg font-semibold text-navy-900 dark:text-white mb-2 line-clamp-2 font-display">
          {idea.title}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-3">
          {idea.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {idea.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-xs text-slate-500 dark:text-slate-400">
              {tag}
              {idea.tags.indexOf(tag) < Math.min(idea.tags.length, 3) - 1 && ' ·'}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-navy-800">
          <div className="flex items-center gap-2 min-w-0">
            <UserAvatar src={idea.creator.avatar} name={idea.creator.name} size="sm" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-navy-900 dark:text-white truncate">{idea.creator.name}</p>
              <p className="text-xs text-slate-400">{idea.createdAt}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
            <button
              onClick={() => toggleUpvote(idea.id)}
              className={`flex items-center gap-1 text-xs hover:text-red-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple rounded ${upvoted ? 'text-red-500' : ''}`}
              aria-label={upvoted ? 'Remove upvote' : 'Upvote'}
            >
              <Heart className={`w-3.5 h-3.5 ${upvoted ? 'fill-current' : ''}`} />
              {formatNumber(idea.upvotes)}
            </button>
            <span className="flex items-center gap-1 text-xs">
              <MessageCircle className="w-3.5 h-3.5" />
              {idea.comments}
            </span>
            <span className="flex items-center gap-1 text-xs hidden sm:flex">
              <Eye className="w-3.5 h-3.5" />
              {formatNumber(idea.views)}
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
