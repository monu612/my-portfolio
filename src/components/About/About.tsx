'use client';

import { PORTFOLIO_DATA } from '@/lib/data';
import BentoCard from './BentoCard';
import StatsCounter from './StatsCounter';
import { MapPin, GraduationCap, Code2, Rocket } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';

export default function About() {
  const { about, stats } = PORTFOLIO_DATA;
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (sectionRef.current && titleRef.current) {
      gsap.to(titleRef.current, {
        y: 50,
        opacity: 0.8,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div ref={titleRef} className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-50 sm:text-4xl">About Me</h2>
          <p className="mt-4 text-lg leading-8 text-gray-400">
            A glimpse into my world, philosophy, and what drives me to create.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[250px]">
          {/* Main Bio Card */}
          <BentoCard className="md:col-span-2 lg:col-span-2 row-span-2 flex flex-col justify-between" delay={0.1}>
            <div>
              <Code2 className="h-8 w-8 text-indigo-400 mb-6" />
              <p className="text-gray-300 leading-relaxed">
                {about.bio}
              </p>
            </div>
            <div className="mt-8 pt-8 border-t border-white/5">
              <p className="text-gray-400 italic">"{about.philosophy}"</p>
            </div>
          </BentoCard>

          {/* Location & Education */}
          <BentoCard className="md:col-span-1 lg:col-span-2 row-span-1 flex items-center" delay={0.2}>
            <div className="flex gap-6 w-full">
              <div className="flex-1">
                <MapPin className="h-6 w-6 text-emerald-400 mb-4" />
                <h4 className="text-sm font-medium text-gray-400">Location</h4>
                <p className="text-lg font-semibold text-gray-50 mt-1">{about.location}</p>
              </div>
              <div className="w-px bg-white/10" />
              <div className="flex-1">
                <GraduationCap className="h-6 w-6 text-violet-400 mb-4" />
                <h4 className="text-sm font-medium text-gray-400">Education</h4>
                <p className="text-lg font-semibold text-gray-50 mt-1">{about.education}</p>
              </div>
            </div>
          </BentoCard>

          {/* Stats Grid */}
          <div className="md:col-span-3 lg:col-span-2 row-span-1 grid grid-cols-2 gap-6">
            {stats.map((stat, idx) => (
              <BentoCard key={stat.label} className="flex flex-col items-center justify-center text-center !p-6" delay={0.3 + idx * 0.1}>
                <div className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                  <StatsCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm font-medium text-gray-400 uppercase tracking-wider">{stat.label}</div>
              </BentoCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
