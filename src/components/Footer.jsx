import React from 'react';
import { ArrowUp, Code } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="py-12 border-t border-zinc-900 bg-zinc-950 text-zinc-500 text-sm font-mono">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Brand Logo & Copyright */}
        <div className="flex items-center gap-2.5">
          <Code className="h-4 w-4 text-sky-500/80" />
          <span className="text-zinc-400 font-semibold tracking-wide">AJAI L</span>
          <span className="text-zinc-600">|</span>
          <span className="text-zinc-500 text-xs">© {currentYear} All Rights Reserved</span>
        </div>

        {/* Center Side: Stack Notice */}
        <div className="text-zinc-600 text-xs">
          Built with{' '}
          <span className="text-zinc-400 hover:text-white transition-colors duration-200">React</span>
          {', '}
          <span className="text-zinc-400 hover:text-white transition-colors duration-200">Tailwind CSS</span>
          {' & '}
          <span className="text-zinc-400 hover:text-white transition-colors duration-200">Framer Motion</span>
        </div>

        {/* Right Side: Scroll to top */}
        <div>
          <a
            href="#home"
            onClick={handleScrollToTop}
            className="inline-flex items-center gap-2 text-zinc-500 hover:text-white transition-colors py-1 px-3 border border-zinc-900 rounded-lg hover:border-zinc-800 bg-zinc-900/10 hover:bg-zinc-900/30"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>

      </div>
    </footer>
  );
}
