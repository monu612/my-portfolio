'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA } from '@/lib/data';
import TechSphere from './TechSphere';
import SkillBar from './SkillBar';
import { cn } from '../About/BentoCard';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';

export default function Skills() {
  const categories = Object.keys(PORTFOLIO_DATA.skills) as Array<keyof typeof PORTFOLIO_DATA.skills>;
  const [activeTab, setActiveTab] = useState<keyof typeof PORTFOLIO_DATA.skills>(categories[0]);
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (sectionRef.current && bgRef.current) {
      gsap.to(bgRef.current, {
        yPercent: 30,
        rotation: 45,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="relative py-24 sm:py-32 overflow-hidden bg-gray-950">
      {/* Background Gradients */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
        <div ref={bgRef} className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#8b5cf6] to-[#22d3ee] opacity-10 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-50 sm:text-4xl">Technical Arsenal</h2>
          <p className="mt-4 text-lg leading-8 text-gray-400">
            A diverse set of tools and technologies I use to bring ideas to life.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Interactive 3D Sphere */}
          <div className="relative rounded-3xl border border-white/5 bg-white/[0.02] p-4 backdrop-blur-sm order-2 lg:order-1 hidden md:block">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-purple-500/5 rounded-3xl" />
            <TechSphere />
          </div>

          {/* Right Column: Skills Tabs & Bars */}
          <div className="order-1 lg:order-2 flex flex-col h-full">
            <div className="flex space-x-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveTab(category)}
                  className={cn(
                    'relative px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap',
                    activeTab === category ? 'text-gray-50' : 'text-gray-400 hover:text-gray-200 hover:bg-white/[0.05]'
                  )}
                >
                  {activeTab === category && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-white/[0.08] border border-white/10 rounded-full"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 capitalize">{category}</span>
                </button>
              ))}
            </div>

            <div className="relative min-h-[400px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
                    {PORTFOLIO_DATA.skills[activeTab].map((skill, idx) => (
                      <SkillBar key={skill} name={skill} delay={idx * 0.1} />
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
