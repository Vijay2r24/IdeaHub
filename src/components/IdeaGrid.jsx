import IdeaCard from './IdeaCard';
import { Lightbulb } from 'lucide-react';

export default function IdeaGrid({ ideas, loading = false }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="rounded-2xl overflow-hidden border border-slate-200 dark:border-navy-700">
            <div className="h-44 skeleton" />
            <div className="p-5 space-y-3">
              <div className="h-4 w-20 skeleton rounded" />
              <div className="h-5 w-full skeleton rounded" />
              <div className="h-4 w-3/4 skeleton rounded" />
              <div className="h-10 w-full skeleton rounded" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!ideas.length) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-navy-800 flex items-center justify-center mb-4">
          <Lightbulb className="w-8 h-8 text-slate-400" />
        </div>
        <h3 className="text-lg font-semibold text-navy-900 dark:text-white mb-2">No ideas found</h3>
        <p className="text-slate-500 dark:text-slate-400 max-w-md">
          Try adjusting your search or filters, or be the first to share an idea in this category.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {ideas.map((idea, index) => (
        <IdeaCard key={idea.id} idea={idea} index={index} />
      ))}
    </div>
  );
}
