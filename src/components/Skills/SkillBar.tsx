'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface SkillBarProps {
  name: string;
  delay?: number;
}

export default function SkillBar({ name, delay = 0 }: SkillBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  // Let's generate a random width between 75% and 95% for the skills
  // Since we don't have percentages in data.ts, this makes the visual interesting
  // Or we could map it deterministically by string length just to keep it consistent
  const getWidth = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const val = Math.abs(hash) % 25; // 0 to 24
    return 75 + val; // 75% to 99%
  };

  const percentage = getWidth(name);

  return (
    <div className="mb-6" ref={ref}>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-300">{name}</span>
        <span className="text-xs font-mono text-gray-500">{percentage}%</span>
      </div>
      <div className="h-2 w-full bg-white/[0.03] rounded-full overflow-hidden border border-white/5">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 relative"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${percentage}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: 'easeOut' }}
        >
          <div className="absolute top-0 right-0 bottom-0 left-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px] animate-pulse" />
        </motion.div>
      </div>
    </div>
  );
}
