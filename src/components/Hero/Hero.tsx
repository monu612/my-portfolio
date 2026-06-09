'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { PORTFOLIO_DATA } from '@/lib/data';
import MagneticButton from '../ui/MagneticButton';
import Typewriter from './Typewriter';
import ProfileCard3D from './ProfileCard3D';
import ParticleField from './ParticleField';

export default function Hero() {
  const { personal, about } = PORTFOLIO_DATA;

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Particles */}
      <ParticleField />
      
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[150px] pointer-events-none mix-blend-screen" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-8">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 text-center lg:text-left space-y-8"
          >
            <div className="space-y-4">

              
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white leading-[1.1]">
                Hey, I'm <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400">
                  {personal.name.split(' ')[0]}
                </span>
                .
              </h1>
              
              <div className="h-10 mt-6 flex justify-center lg:justify-start">
                <Typewriter />
              </div>
              
              <p className="max-w-xl mx-auto lg:mx-0 text-gray-400 text-lg leading-relaxed mt-6">
                {about.bio}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 pt-6">
              <MagneticButton 
                className="w-full sm:w-auto px-8 py-4 text-base group"
                onClick={() => {
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span className="flex items-center">
                  View Projects
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
              </MagneticButton>
              
              <div className="flex items-center gap-4">
                <MagneticButton 
                  variant="ghost" 
                  className="p-3 w-12 h-12 rounded-full"
                  onClick={() => window.open(personal.github, '_blank', 'noreferrer')}
                  aria-label="GitHub"
                >
                  <FaGithub className="w-5 h-5 text-[#9ca3b0]" />
                </MagneticButton>
                <MagneticButton 
                  variant="ghost" 
                  className="p-3 w-12 h-12 rounded-full"
                  onClick={() => window.open(personal.linkedin, '_blank', 'noreferrer')}
                  aria-label="LinkedIn"
                >
                  <FaLinkedin className="w-5 h-5 text-[#9ca3b0]" />
                </MagneticButton>
              </div>
            </div>
          </motion.div>

          {/* 3D Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.175, 0.885, 0.32, 1.275] }}
            className="flex-1 flex justify-center lg:justify-end"
          >
            <ProfileCard3D />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
