'use client';

import { motion } from 'framer-motion';

/**
 * Soft, blurred gradient orbs that drift slowly behind the hero. Pure
 * decoration — marked aria-hidden. Cheap on GPU thanks to transform-only
 * animation (no layout thrash).
 */
export function GradientOrbs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <motion.div
        className="absolute -top-32 -left-32 h-[36rem] w-[36rem] rounded-full bg-brand/30 blur-[120px]"
        animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-32 -right-32 h-[40rem] w-[40rem] rounded-full bg-anthracite-900/20 dark:bg-brand-700/30 blur-[140px]"
        animate={{ x: [0, -40, 0], y: [0, -20, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/3 left-1/3 h-72 w-72 rounded-full bg-brand-300/30 blur-[100px]"
        animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}
