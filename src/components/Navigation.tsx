'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import MagneticButton from './ui/MagneticButton';
import { PORTFOLIO_DATA } from '@/lib/data';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 inset-x-0 z-50 transition-all duration-500',
          isScrolled ? 'py-3' : 'py-6'
        )}
      >
        <div className="container mx-auto px-6 lg:px-12">
          <div
            className={cn(
              'flex items-center justify-between rounded-full px-6 py-3 transition-all duration-500',
              isScrolled
                ? 'bg-gray-950/40 backdrop-blur-xl border border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)]'
                : 'bg-transparent border-transparent'
            )}
          >
            {/* Logo */}
            <a href="#" className="relative z-50 flex items-center gap-2 group">
              <span className="text-xl font-bold tracking-tighter text-white group-hover:text-indigo-400 transition-colors">
                monu<span className="text-indigo-500">.dev</span>
              </span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-indigo-500 transition-all group-hover:w-full rounded-full" />
                </a>
              ))}
            </nav>

            {/* CTA & Mobile Toggle */}
            <div className="flex items-center gap-4 relative z-50">
              <div className="hidden md:block">
                <MagneticButton variant="secondary" className="px-5 py-2 text-sm">
                  Let's Talk
                </MagneticButton>
              </div>

              <button
                className="md:hidden p-2 text-gray-300 hover:text-white transition-colors focus:outline-none"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-gray-950/95 backdrop-blur-2xl md:hidden pt-28 px-6 pb-6 flex flex-col"
          >
            <nav className="flex flex-col gap-6 items-center flex-1 justify-center">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-3xl font-bold text-gray-200 hover:text-indigo-400 transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.1, duration: 0.4 }}
                className="mt-8"
              >
                <MagneticButton variant="primary" className="px-8 py-4 text-lg">
                  Let's Talk
                </MagneticButton>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
