import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, Eye, Plus } from 'lucide-react';
import StatCard from '../components/StatCard';
import IdeaGrid from '../components/IdeaGrid';
import Button from '../components/Button';
import Modal from '../components/Modal';
import { useState } from 'react';
import { useIdeas } from '../hooks/useIdeas';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const { getUserIdeas, getSavedIdeas, activity, deleteIdea } = useIdeas();
  const [deleteId, setDeleteId] = useState(null);

  const userIdeas = user ? getUserIdeas(user.username) : [];
  const savedIdeas = getSavedIdeas();
  const totalUpvotes = userIdeas.reduce((sum, i) => sum + i.upvotes, 0);
  const totalComments = userIdeas.reduce((sum, i) => sum + i.comments, 0);
  const totalViews = userIdeas.reduce((sum, i) => sum + i.views, 0);

  const handleDelete = () => {
    if (deleteId) {
      deleteIdea(deleteId);
      setDeleteId(null);
    }
  };

  return (
    <div className="pt-24 pb-24 md:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-navy-900 dark:text-white font-display mb-1">
            Welcome back 👋
          </h1>
          <p className="text-slate-500 dark:text-slate-400">
            {user ? `Here's what's happening with your ideas, ${user.name.split(' ')[0]}.` : 'Sign in to manage your ideas.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <StatCard label="Ideas Published" value={userIdeas.length} icon="ideas" color="purple" delay={0} />
          <StatCard label="Total Upvotes" value={totalUpvotes} icon="upvotes" color="blue" delay={0.1} />
          <StatCard label="Comments" value={totalComments} icon="comments" color="cyan" delay={0.2} />
          <StatCard label="Views" value={totalViews >= 1000 ? `${(totalViews / 1000).toFixed(1)}K` : totalViews} icon="views" color="green" delay={0.3} />
        </div>

        {/* Your Ideas */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-navy-900 dark:text-white font-display">Your Ideas</h2>
            <Link to="/submit">
              <Button size="sm"><Plus className="w-4 h-4" /> New Idea</Button>
            </Link>
          </div>
          {userIdeas.length === 0 ? (
            <div className="text-center py-12 rounded-2xl border border-dashed border-slate-300 dark:border-navy-600">
              <p className="text-slate-500 mb-4">You haven't published any ideas yet.</p>
              <Link to="/submit"><Button>Share Your First Idea</Button></Link>
            </div>
          ) : (
            <div className="space-y-4">
              {userIdeas.map((idea) => (
                <motion.div
                  key={idea.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700"
                >
                  {idea.image && (
                    <img src={idea.image} alt="" className="w-16 h-16 rounded-lg object-cover hidden sm:block" />
                  )}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-navy-900 dark:text-white truncate">{idea.title}</h3>
                    <p className="text-sm text-slate-500">{idea.upvotes} upvotes · {idea.views} views</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link to={`/idea/${idea.id}`}>
                      <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800" aria-label="View">
                        <Eye className="w-4 h-4 text-slate-500" />
                      </button>
                    </Link>
                    <button
                      onClick={() => setDeleteId(idea.id)}
                      className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20"
                      aria-label="Delete"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* Saved Ideas */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-navy-900 dark:text-white font-display mb-6">Saved Ideas</h2>
          {savedIdeas.length === 0 ? (
            <p className="text-slate-500 text-center py-8">No saved ideas yet. Bookmark ideas you find interesting!</p>
          ) : (
            <IdeaGrid ideas={savedIdeas} />
          )}
        </section>

        {/* Recent Activity */}
        <section>
          <h2 className="text-xl font-bold text-navy-900 dark:text-white font-display mb-6">Recent Activity</h2>
          <div className="space-y-3">
            {activity.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700"
              >
                <div className="w-2 h-2 rounded-full bg-accent-purple flex-shrink-0" />
                <p className="text-sm text-navy-900 dark:text-white flex-1">{item.message}</p>
                <span className="text-xs text-slate-400 flex-shrink-0">{item.time}</span>
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Idea">
        <p className="text-slate-600 dark:text-slate-300 mb-6">Are you sure you want to delete this idea?</p>
        <div className="flex gap-3 justify-end">
          <Button variant="secondary" onClick={() => setDeleteId(null)}>Cancel</Button>
          <Button variant="danger" onClick={handleDelete}>Delete</Button>
        </div>
      </Modal>
    </div>
  );
}
