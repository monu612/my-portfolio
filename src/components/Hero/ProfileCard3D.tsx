'use client';

import { useRef, MouseEvent } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import Image from 'next/image';

export default function ProfileCard3D() {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-72 h-96 md:w-80 md:h-[28rem] group"
      style={{ perspective: 1000 }}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="w-full h-full relative rounded-3xl border border-white/10 bg-gray-900/40 backdrop-blur-md p-4 shadow-[0_0_40px_rgba(99,102,241,0.1)] transition-shadow duration-500 group-hover:shadow-[0_0_60px_rgba(139,92,246,0.3)]"
      >
        <div 
          className="w-full h-full relative rounded-2xl overflow-hidden bg-gray-800"
          style={{ transform: "translateZ(40px)" }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/20 to-transparent z-10" />
          
          {/* We will use a fallback div if /monu.png is missing during dev, but standard Next.js Image component handles it with proper alt text */}
          <Image
            src="/monu.png"
            alt="Manuranjan Kutum"
            fill
            className="object-cover object-top grayscale hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
            sizes="(max-width: 768px) 100vw, 320px"
            priority
          />
        </div>
        
        <div 
          className="absolute bottom-8 left-8 right-8 z-20 pointer-events-none"
          style={{ transform: "translateZ(80px)" }}
        >
          <div className="flex items-center gap-3 bg-gray-950/60 backdrop-blur-md w-max px-4 py-2 rounded-full border border-white/10">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-medium text-emerald-400 tracking-wide uppercase">Available for work</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
