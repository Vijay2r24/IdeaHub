import { motion } from 'framer-motion';
import { Mail, User, Calendar, Tag, Target, Lightbulb } from 'lucide-react';
import UserAvatar from './UserAvatar';

export default function UserSubmittedIdeas({ ideas }) {
  if (!ideas.length) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center py-16 px-6 rounded-3xl border-2 border-dashed border-slate-200 dark:border-navy-700 bg-white/50 dark:bg-navy-900/30"
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-purple/20 to-accent-blue/20 flex items-center justify-center mx-auto mb-5"
        >
          <Lightbulb className="w-8 h-8 text-accent-purple" />
        </motion.div>
        <h3 className="text-xl font-semibold text-navy-900 dark:text-white mb-2 font-display">
          No ideas shared yet
        </h3>
        <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto text-sm">
          Be the first to submit your idea. Once you share, it will appear here instantly.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      {ideas.map((idea, index) => (
        <motion.article
          key={idea.id}
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ y: -4 }}
          data-aos="fade-up"
          data-aos-delay={index * 100}
          className="group rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 overflow-hidden hover:shadow-xl hover:shadow-purple-500/10 hover:border-accent-purple/30 transition-all duration-300"
        >
          <div className="grid md:grid-cols-5 gap-0">
            {idea.image && (
              <motion.div
                className="md:col-span-2 h-48 md:h-auto overflow-hidden"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
              >
                <img
                  src={idea.image}
                  alt={idea.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
            )}

            <div className={`p-6 md:p-8 ${idea.image ? 'md:col-span-3' : 'md:col-span-5'}`}>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', delay: index * 0.1 + 0.2 }}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-accent-purple/10 text-accent-purple"
                >
                  {idea.category}
                </motion.span>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-400">
                  {idea.stage}
                </span>
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400"
                >
                  ✓ Submitted
                </motion.span>
              </div>

              <h3 className="text-xl md:text-2xl font-bold text-navy-900 dark:text-white mb-2 font-display">
                {idea.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-5 leading-relaxed">
                {idea.description}
              </p>

              <div className="grid sm:grid-cols-2 gap-3 mb-5">
                {idea.problem && (
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-navy-800/50">
                    <p className="text-xs font-semibold text-accent-purple mb-1">Problem</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">{idea.problem}</p>
                  </div>
                )}
                {idea.solution && (
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-navy-800/50">
                    <p className="text-xs font-semibold text-accent-purple mb-1">Solution</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">{idea.solution}</p>
                  </div>
                )}
              </div>

              {idea.tags?.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 mb-5">
                  <Tag className="w-3.5 h-3.5 text-slate-400" />
                  {idea.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2 py-0.5 rounded-md bg-slate-100 dark:bg-navy-800 text-slate-500">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-100 dark:border-navy-800 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <UserAvatar
                    src={idea.creator?.avatar}
                    name={idea.submitterName || idea.creator?.name}
                    size="sm"
                  />
                  <span className="font-medium text-navy-900 dark:text-white">
                    {idea.submitterName || idea.creator?.name}
                  </span>
                </div>
                {idea.email && (
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5" />
                    {idea.email}
                  </span>
                )}
                {idea.targetAudience && (
                  <span className="flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5" />
                    {idea.targetAudience}
                  </span>
                )}
                <span className="flex items-center gap-1.5 ml-auto">
                  <Calendar className="w-3.5 h-3.5" />
                  {idea.createdAt}
                </span>
              </div>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
