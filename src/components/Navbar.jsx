import React, { useState, useEffect } from 'react';
import gsap from 'gsap';

export default function Navbar({ scrollTo }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Toggle body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isMenuOpen]);

  const handleLinkClick = (id) => {
    setIsMenuOpen(false);
    scrollTo(id);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full p-6 flex justify-between items-center z-[100] backdrop-blur-md bg-neutral-950/50 border-b border-white/5">
        <div className="text-2xl font-black text-white tracking-tighter">
          DEV<span className="text-indigo-400">.</span>
        </div>
        
        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 text-sm font-medium tracking-widest text-neutral-400">
          <button onClick={() => scrollTo('about')} className="hover:text-white transition-colors cursor-pointer uppercase">About</button>
          <button onClick={() => scrollTo('skills')} className="hover:text-white transition-colors cursor-pointer uppercase">Skills</button>
          <button onClick={() => scrollTo('projects')} className="hover:text-white transition-colors cursor-pointer uppercase">Projects</button>
          <button onClick={() => scrollTo('contact')} className="hover:text-white transition-colors cursor-pointer uppercase text-indigo-400 border border-indigo-400/20 px-4 py-1 rounded-full hover:bg-indigo-400 hover:text-white transition-all">Contact</button>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden flex flex-col gap-1.5 z-[110] relative p-2"
        >
          <span className={`w-8 h-[2px] bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-[8px]' : ''}`}></span>
          <span className={`w-8 h-[2px] bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`w-8 h-[2px] bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-[8px]' : ''}`}></span>
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-[90] bg-neutral-950/95 backdrop-blur-2xl transition-all duration-500 md:hidden ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none invisible'}`}>
        <div className="flex flex-col items-center justify-center h-full gap-8">
          <button onClick={() => handleLinkClick('about')} className="text-4xl font-bold text-white hover:text-indigo-400 transition-colors uppercase tracking-tighter">About</button>
          <button onClick={() => handleLinkClick('skills')} className="text-4xl font-bold text-white hover:text-indigo-400 transition-colors uppercase tracking-tighter">Skills</button>
          <button onClick={() => handleLinkClick('projects')} className="text-4xl font-bold text-white hover:text-indigo-400 transition-colors uppercase tracking-tighter">Projects</button>
          <button onClick={() => handleLinkClick('contact')} className="text-4xl font-bold text-indigo-400 hover:text-white transition-colors uppercase tracking-tighter">Contact</button>
          
          <div className="mt-12 flex gap-6">
             <div className="w-10 h-[1px] bg-white/20 self-center"></div>
             <p className="text-neutral-500 font-mono text-xs uppercase tracking-widest">Connect</p>
             <div className="w-10 h-[1px] bg-white/20 self-center"></div>
          </div>
        </div>
      </div>
    </>
  );
}
