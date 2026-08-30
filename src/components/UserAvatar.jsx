import { motion } from 'framer-motion';

export default function UserAvatar({ src, name, size = 'md', className = '' }) {
  const sizes = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-14 h-14 text-lg',
    xl: 'w-20 h-20 text-2xl',
  };

  const initials = name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`${sizes[size]} rounded-full overflow-hidden flex-shrink-0 bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center font-semibold text-white ${className}`}
    >
      {src ? (
        <img src={src} alt={name || 'User avatar'} className="w-full h-full object-cover" />
      ) : (
        <span>{initials}</span>
      )}
    </motion.div>
  );
}
