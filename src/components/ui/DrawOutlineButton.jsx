import { motion } from 'motion/react';

export function DrawOutlineButton({ 
  children, 
  href = '#', 
  className = '',
  ...props 
}) {
  return (
    <motion.a
      href={href}
      className={`group relative px-10 py-4 mt-4 inline-block text-xs tracking-[0.2em] uppercase font-medium bg-white text-[#1a1a1a] transition-all duration-400 hover:bg-white/90 hover:text-[var(--accent)] shadow-lg shadow-black/10 hover:shadow-xl hover:shadow-[var(--accent)]/20 hover:-translate-y-0.5 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      {...props}
    >
      <span>{children}</span>
      <span className="absolute left-0 top-0 h-[2px] w-0 bg-[var(--accent)] transition-all duration-300 group-hover:w-full" />
      <span className="absolute right-0 top-0 h-0 w-[2px] bg-[var(--accent)] transition-all delay-100 duration-300 group-hover:h-full" />
      <span className="absolute bottom-0 right-0 h-[2px] w-0 bg-[var(--accent)] transition-all delay-200 duration-300 group-hover:w-full" />
      <span className="absolute bottom-0 left-0 h-0 w-[2px] bg-[var(--accent)] transition-all delay-300 duration-300 group-hover:h-full" />
    </motion.a>
  );
}