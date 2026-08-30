import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, Info, AlertCircle, X } from 'lucide-react';
import { useIdeas } from '../hooks/useIdeas';

const toastStyles = {
  success: {
    icon: CheckCircle,
    bg: 'bg-gradient-to-r from-emerald-600 via-emerald-600 to-teal-700 text-white border border-emerald-400/40 shadow-xl shadow-emerald-600/30',
    badgeBg: 'bg-white/20 text-white',
    badgeText: 'text-emerald-100',
    title: 'Success 🚀',
  },
  info: {
    icon: Info,
    bg: 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white border border-blue-400/40 shadow-xl shadow-blue-600/30',
    badgeBg: 'bg-white/20 text-white',
    badgeText: 'text-blue-100',
    title: 'Information',
  },
  error: {
    icon: AlertCircle,
    bg: 'bg-gradient-to-r from-red-600 to-rose-700 text-white border border-red-400/40 shadow-xl shadow-red-600/30',
    badgeBg: 'bg-white/20 text-white',
    badgeText: 'text-red-100',
    title: 'Error',
  },
};

export default function ToastContainer() {
  const { toasts } = useIdeas();
  const [dismissed, setDismissed] = useState([]);

  const visibleToasts = toasts.filter((t) => !dismissed.includes(t.id));

  return (
    <div className="fixed top-20 right-4 z-[9999] flex flex-col gap-3 max-w-md w-[calc(100vw-2rem)] sm:w-96 pointer-events-none">
      <AnimatePresence>
        {visibleToasts.map((toast) => {
          const style = toastStyles[toast.type] || toastStyles.success;
          const Icon = style.icon;
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -25, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              transition={{ type: 'spring', damping: 22, stiffness: 300 }}
              className={`pointer-events-auto flex items-start gap-3.5 p-4 rounded-2xl ${style.bg}`}
            >
              <div className={`p-2 rounded-xl ${style.badgeBg} shrink-0 mt-0.5 shadow-sm`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 pr-1">
                <p className={`text-xs font-bold uppercase tracking-wider ${style.badgeText} mb-0.5`}>
                  {style.title}
                </p>
                <p className="text-xs sm:text-sm font-medium leading-relaxed text-white">
                  {toast.message}
                </p>
              </div>
              <button
                onClick={() => setDismissed((prev) => [...prev, toast.id])}
                className="text-white/70 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
                aria-label="Dismiss"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
