'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA } from '@/lib/data';

export default function Typewriter() {
  const words = PORTFOLIO_DATA.skills.vibe;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <div className="flex items-center text-xl md:text-2xl font-mono text-gray-400">
      <span className="mr-3">I build</span>
      <div className="relative inline-block overflow-hidden h-[1.5em] w-64 md:w-80">
        <AnimatePresence mode="wait">
          <motion.span
            key={index}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -30, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.175, 0.885, 0.32, 1.275] }}
            className="absolute left-0 top-1/2 -translate-y-1/2 text-cyan-400 font-bold whitespace-nowrap drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]"
          >
            {words[index]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}
