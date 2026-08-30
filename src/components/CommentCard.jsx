import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Reply } from 'lucide-react';
import UserAvatar from './UserAvatar';

function timeAgo(dateStr) {
  const date = new Date(dateStr);
  const now = new Date();
  const diff = Math.floor((now - date) / 1000);
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export default function CommentCard({ comment, index = 0 }) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(comment.likes || 0);

  const handleLike = () => {
    setLiked(!liked);
    setLikes((prev) => prev + (liked ? -1 : 1));
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="flex gap-3 p-4 rounded-xl bg-slate-50 dark:bg-navy-800/50"
    >
      <UserAvatar src={comment.user.avatar} name={comment.user.name} size="sm" />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-semibold text-navy-900 dark:text-white">{comment.user.name}</span>
          <span className="text-xs text-slate-400">{timeAgo(comment.createdAt)}</span>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-300 mb-2">{comment.text}</p>
        <div className="flex items-center gap-4">
          <button
            onClick={handleLike}
            className={`flex items-center gap-1 text-xs transition-colors ${liked ? 'text-red-500' : 'text-slate-400 hover:text-red-500'}`}
          >
            <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-current' : ''}`} />
            {likes}
          </button>
          <button className="flex items-center gap-1 text-xs text-slate-400 hover:text-accent-purple transition-colors">
            <Reply className="w-3.5 h-3.5" />
            Reply
          </button>
        </div>
      </div>
    </motion.div>
  );
}
