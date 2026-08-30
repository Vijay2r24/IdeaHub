import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Bookmark, Share2, ArrowLeft, Eye, Send } from 'lucide-react';
import UserAvatar from '../components/UserAvatar';
import CommentCard from '../components/CommentCard';
import Button from '../components/Button';
import Modal from '../components/Modal';
import { useIdeas } from '../hooks/useIdeas';
import { useAuth } from '../context/AuthContext';

export default function IdeaDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    getIdeaById, toggleUpvote, toggleBookmark, isUpvoted, isBookmarked,
    addComment, incrementViews, deleteIdea, comments,
  } = useIdeas();

  const idea = getIdeaById(id);
  const [commentText, setCommentText] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [shared, setShared] = useState(false);

  useEffect(() => {
    if (idea) incrementViews(id);
  }, [id, idea, incrementViews]);

  if (!idea) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-navy-900 dark:text-white mb-2">Idea not found</h2>
          <p className="text-slate-500 mb-6">This idea may have been removed or doesn't exist.</p>
          <Link to="/explore"><Button>Explore Ideas</Button></Link>
        </div>
      </div>
    );
  }

  const ideaComments = comments[id] || [];
  const upvoted = isUpvoted(id);
  const bookmarked = isBookmarked(id);
  const isOwner = user?.username === idea.creator.username;

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    } catch {
      /* clipboard not available */
    }
  };

  const handleComment = (e) => {
    e.preventDefault();
    if (commentText.trim()) {
      addComment(id, commentText);
      setCommentText('');
    }
  };

  const handleDelete = () => {
    deleteIdea(id);
    setShowDeleteModal(false);
    navigate('/dashboard');
  };

  return (
    <div className="pt-24 pb-24 md:pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-slate-500 hover:text-accent-purple mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <motion.article initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {idea.image && (
            <div className="rounded-2xl overflow-hidden h-64 md:h-80 mb-8">
              <img src={idea.image} alt={idea.title} className="w-full h-full object-cover" />
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full text-sm font-medium bg-accent-purple/10 text-accent-purple">
              {idea.category}
            </span>
            <span className="px-3 py-1 rounded-full text-sm bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-400">
              {idea.stage}
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-navy-900 dark:text-white mb-4 font-display">
            {idea.title}
          </h1>

          <div className="flex items-center gap-4 mb-8">
            <Link to={`/profile/${idea.creator.username}`} className="flex items-center gap-3">
              <UserAvatar src={idea.creator.avatar} name={idea.creator.name} size="md" />
              <div>
                <p className="font-medium text-navy-900 dark:text-white">{idea.creator.name}</p>
                <p className="text-sm text-slate-400">{idea.createdAt}</p>
              </div>
            </Link>
          </div>

          <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
            {idea.description}
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {[
              { label: 'Problem', content: idea.problem },
              { label: 'Proposed Solution', content: idea.solution },
              { label: 'Target Audience', content: idea.targetAudience },
              { label: 'Current Stage', content: idea.stage },
            ].map((section) => (
              <div key={section.label} className="p-5 rounded-2xl bg-slate-50 dark:bg-navy-800/50 border border-slate-200 dark:border-navy-700">
                <h3 className="text-sm font-semibold text-accent-purple mb-2">{section.label}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">{section.content}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {idea.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 rounded-full text-sm bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-400">
                {tag}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 p-4 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 mb-10">
            <button
              onClick={() => toggleUpvote(id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                upvoted ? 'bg-red-50 dark:bg-red-900/20 text-red-500' : 'hover:bg-slate-100 dark:hover:bg-navy-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Heart className={`w-4 h-4 ${upvoted ? 'fill-current' : ''}`} />
              {idea.upvotes} Upvotes
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800">
              <MessageCircle className="w-4 h-4" />
              {idea.comments} Comments
            </button>
            <button
              onClick={() => toggleBookmark(id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                bookmarked ? 'bg-accent-purple/10 text-accent-purple' : 'hover:bg-slate-100 dark:hover:bg-navy-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
              Save
            </button>
            <button
              onClick={handleShare}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800"
            >
              <Share2 className="w-4 h-4" />
              {shared ? 'Copied!' : 'Share'}
            </button>
            <span className="flex items-center gap-1 text-sm text-slate-400 ml-auto">
              <Eye className="w-4 h-4" /> {idea.views} views
            </span>
            {isOwner && (
              <Button variant="danger" size="sm" onClick={() => setShowDeleteModal(true)}>
                Delete
              </Button>
            )}
          </div>

          {/* Comments */}
          <section>
            <h2 className="text-xl font-bold text-navy-900 dark:text-white mb-6 font-display">
              Comments ({ideaComments.length})
            </h2>

            <form onSubmit={handleComment} className="flex gap-3 mb-8">
              <UserAvatar src={user?.avatar} name={user?.name || 'You'} size="sm" />
              <div className="flex-1 flex gap-2">
                <input
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Share your thoughts..."
                  className="flex-1 px-4 py-2.5 rounded-xl bg-white dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-navy-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent-purple/50 text-sm"
                />
                <Button type="submit" size="sm" disabled={!commentText.trim()}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </form>

            <div className="space-y-4">
              {ideaComments.length === 0 ? (
                <p className="text-center text-slate-500 py-8">No comments yet. Be the first to share your thoughts!</p>
              ) : (
                ideaComments.map((comment, i) => (
                  <CommentCard key={comment.id} comment={comment} index={i} />
                ))
              )}
            </div>
          </section>
        </motion.article>
      </div>

      <Modal isOpen={showDeleteModal} onClose={() => setShowDeleteModal(false)} title="Delete Idea">
        <p className="text-slate-600 dark:text-slate-300 mb-6">
          Are you sure you want to delete "{idea.title}"? This action cannot be undone.
        </p>
        <div className="flex gap-3 justify-end">
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>Cancel</Button>
          <Button variant="danger" onClick={handleDelete}>Delete</Button>
        </div>
      </Modal>
    </div>
  );
}
