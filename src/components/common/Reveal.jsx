import { motion } from 'framer-motion';

export function Reveal({ children, className = '', style, delay = 0, immediate = false }) {
  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, delay, ease: [0.2, 0, 0, 1] }}
        className={className}
        style={style}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.25, delay, ease: [0.2, 0, 0, 1] }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}
