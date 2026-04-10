import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-12 px-6 bg-neutral-950 relative z-10 w-full border-t border-white/5 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto flex flex-col items-center gap-6">
        
        {/* Meaningful Tagline */}
        <p className="text-white font-black text-xl md:text-2xl tracking-tight text-center max-w-lg mb-2">
          Crafting <span className="text-indigo-400 italic">solutions</span> that matter, one line of code at a time.
        </p>

        {/* Informative Subtext */}
        <div className="flex flex-col md:flex-row items-center gap-4 text-neutral-500 font-mono text-xs uppercase tracking-[0.2em]">
          <span>© {currentYear} • All Rights Reserved</span>
          <span className="hidden md:block w-1.5 h-1.5 rounded-full bg-neutral-800"></span>
          <span>Designed with Passion</span>
          <span className="hidden md:block w-1.5 h-1.5 rounded-full bg-neutral-800"></span>
          <span className="text-white/60">Built for the future of the web</span>
        </div>

        {/* Small Scroll Indicator / Back to Top hint */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="mt-6 flex flex-col items-center gap-2 group transition-opacity hover:opacity-100 opacity-60"
        >
          <div className="w-[1px] h-10 bg-gradient-to-b from-white to-transparent group-hover:h-14 transition-all duration-500"></div>
          <span className="text-[10px] font-mono tracking-widest uppercase">Back to top</span>
        </button>

      </div>
    </footer>
  );
}
