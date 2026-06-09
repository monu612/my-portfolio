import { PORTFOLIO_DATA } from '@/lib/data';
import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 border-t border-white/5 py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <span className="text-2xl font-bold tracking-tighter text-white mb-1">
            {PORTFOLIO_DATA.personal.name}
          </span>
          <span className="text-gray-500 font-medium">
            {PORTFOLIO_DATA.personal.role}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a 
            href={PORTFOLIO_DATA.personal.github} 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-indigo-500/20 hover:border-indigo-500/30 hover:text-indigo-400 transition-all duration-300"
            aria-label="GitHub"
          >
            <FaGithub size={20} />
          </a>
          <a 
            href={PORTFOLIO_DATA.personal.linkedin} 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-blue-500/20 hover:border-blue-500/30 hover:text-blue-400 transition-all duration-300"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={20} />
          </a>
          <a 
            href={`mailto:${PORTFOLIO_DATA.personal.email}`}
            className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-cyan-500/20 hover:border-cyan-500/30 hover:text-cyan-400 transition-all duration-300"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
        </div>

        <div className="text-gray-500 text-sm font-medium">
          © {currentYear} {PORTFOLIO_DATA.personal.name}. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
