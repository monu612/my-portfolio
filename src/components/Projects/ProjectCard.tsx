'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  project: {
    id: number;
    title: string;
    subtitle: string;
    desc: string;
    tags: string[];
    metrics: { label: string; value: string }[];
    category: string;
  };
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!ref.current) return;
    
    const rect = ref.current.getBoundingClientRect();
    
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
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group relative w-full h-full rounded-3xl bg-white/5 border border-white/10 p-6 sm:p-8 flex flex-col justify-between gap-6 overflow-hidden transition-colors hover:bg-white/[0.07]"
    >
      <div 
        className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
        style={{ transform: "translateZ(-1px)" }} 
      />
      
      <div className="flex flex-col gap-4 relative z-10" style={{ transform: "translateZ(30px)" }}>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-medium text-indigo-400 mb-1">{project.category}</p>
            <h3 className="text-2xl font-bold text-gray-100">{project.title}</h3>
            <p className="text-gray-400 text-sm mt-1">{project.subtitle}</p>
          </div>
          <button className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer shrink-0">
            <ArrowUpRight size={20} />
          </button>
        </div>
        
        <p className="text-gray-400 leading-relaxed text-sm sm:text-base mt-2">
          {project.desc}
        </p>
      </div>

      <div className="flex flex-col gap-6 relative z-10" style={{ transform: "translateZ(20px)" }}>
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-2 gap-4 bg-black/20 p-4 rounded-2xl border border-white/5">
            {project.metrics.map((metric, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-2xl font-bold text-gray-100">{metric.value}</span>
                <span className="text-xs text-gray-500 uppercase tracking-wider font-medium">{metric.label}</span>
              </div>
            ))}
          </div>
        )}
        
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span 
              key={tag}
              className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-gray-300 backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
