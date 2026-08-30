import { forwardRef } from 'react';
import { motion } from 'framer-motion';

const variants = {
  primary: 'bg-gradient-to-r from-accent-purple to-accent-blue text-white hover:opacity-90 shadow-lg shadow-purple-500/25',
  secondary: 'bg-white dark:bg-navy-800 text-navy-900 dark:text-white border border-slate-200 dark:border-navy-700 hover:bg-slate-50 dark:hover:bg-navy-700',
  ghost: 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800',
  danger: 'bg-red-500 text-white hover:bg-red-600',
  outline: 'border-2 border-accent-purple text-accent-purple hover:bg-accent-purple/10',
};

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
};

const Button = forwardRef(function Button(
  { children, variant = 'primary', size = 'md', className = '', disabled, ...props },
  ref
) {
  return (
    <motion.button
      ref={ref}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple focus-visible:ring-offset-2 dark:focus-visible:ring-offset-navy-950 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </motion.button>
  );
});

export default Button;
