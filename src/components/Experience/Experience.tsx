'use client';

import { useRef } from 'react';
import { PORTFOLIO_DATA } from '@/lib/data';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Briefcase, GraduationCap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!scrollRef.current || !containerRef.current) return;
    
    const panels = gsap.utils.toArray('.experience-panel');
    
    // Create the horizontal scrolling animation
    gsap.to(panels, {
      xPercent: -100 * (panels.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: 1,
        end: () => "+=" + (scrollRef.current?.scrollWidth || 0),
      }
    });
  }, { scope: containerRef });

  return (
    <section id="experience" className="bg-gray-950 text-white relative z-10">
      <div ref={containerRef} className="h-screen flex flex-col justify-center overflow-hidden">
        
        <div className="max-w-7xl mx-auto px-6 w-full mb-8 lg:mb-12 shrink-0">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-purple-400">Journey</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl">
            Education and internships that shaped my path and built my foundation.
          </p>
        </div>

        <div className="flex px-6 md:px-12 items-center flex-nowrap w-[300vw] sm:w-[200vw] lg:w-[150vw]" ref={scrollRef}>
          {PORTFOLIO_DATA.experience.map((exp, index) => (
            <div 
              key={exp.id} 
              className="experience-panel w-[85vw] md:w-[60vw] lg:w-[45vw] flex-shrink-0 pr-6 md:pr-8 lg:pr-12"
            >
              <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-10 h-full relative overflow-hidden group hover:bg-white/[0.07] transition-colors">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-500 text-violet-400">
                  {exp.type === 'Education' ? <GraduationCap size={160} strokeWidth={1} /> : <Briefcase size={160} strokeWidth={1} />}
                </div>
                
                <div className="relative z-10 flex flex-col h-full justify-between gap-8 min-h-[300px]">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-6">
                      <span className="px-4 py-1.5 rounded-full bg-violet-500/10 text-violet-300 text-sm font-medium border border-violet-500/20 backdrop-blur-sm">
                        {exp.date}
                      </span>
                      <span className="text-gray-400 text-sm font-semibold tracking-widest uppercase">
                        {exp.type}
                      </span>
                    </div>
                    
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-100 mb-2 leading-tight">
                      {exp.title}
                    </h3>
                    <p className="text-lg text-violet-400/80 font-medium">
                      {exp.org}
                    </p>
                  </div>
                  
                  <p className="text-gray-400 leading-relaxed text-base md:text-lg">
                    {exp.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
