import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const skillsSectionRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Premium Heading Reveal
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 50, scale: 0.9, filter: 'blur(10px)' },
        {
          opacity: 1, 
          y: 0, 
          scale: 1, 
          filter: 'blur(0px)',
          duration: 1.2, 
          ease: 'power4.out',
          scrollTrigger: { 
            trigger: headingRef.current, 
            start: 'top 85%', 
            toggleActions: 'play none none reverse' 
          }
        }
      );

      // 2. Complex Timelines for each Card
      const cards = gsap.utils.toArray('.skill-card');
      cards.forEach((card, index) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        });

        // A. Slide/rotate card into view
        tl.fromTo(card, 
          { opacity: 0, y: 60, rotationX: 15, transformPerspective: 1000 },
          { opacity: 1, y: 0, rotationX: 0, duration: 1, ease: 'power3.out' }
        );

        // B. Expand colored accent line
        const line = card.querySelector('.skill-line');
        if (line) {
          tl.fromTo(line, 
            { width: 0 }, 
            { width: '2rem', duration: 0.5, ease: 'power2.out' }, 
            '-=0.6' // overlap
          );
        }

        // C. High-end stagger text reveal for each list item
        const items = card.querySelectorAll('li');
        tl.fromTo(items,
          { opacity: 0, x: -20, filter: 'blur(5px)' },
          { 
            opacity: 1, 
            x: 0, 
            filter: 'blur(0px)',
            duration: 0.6, 
            stagger: 0.1, // creates the beautiful cascading effect
            ease: 'power2.out' 
          },
          '-=0.4'
        );
      });

    }, skillsSectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={skillsSectionRef} className="min-h-screen flex items-center px-6 md:px-24 py-32 bg-neutral-950 relative z-10 w-full border-t border-white/5 overflow-hidden">
      
      {/* Subtle Background Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <h2 ref={headingRef} className="text-4xl sm:text-5xl md:text-7xl font-black text-white tracking-tighter mb-16 md:mb-24 text-center">
          Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Arsenal.</span>
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          
          {/* Frontend Card */}
          <div className="skill-card bg-neutral-900/40 border border-white/10 rounded-3xl p-8 md:p-10 backdrop-blur-xl transition-all duration-500 hover:bg-neutral-800/60 hover:border-indigo-500/30 group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 md:mb-8 flex items-center gap-3 tracking-tight">
              <span className="skill-line h-[3px] bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.8)] rounded-full"></span> 
              Frontend
            </h3>
            <ul className="space-y-3 md:space-y-4 font-mono text-xs md:text-sm text-neutral-400">
              <li className="flex items-center gap-3 group/item cursor-pointer">
                <span className="text-indigo-500 group-hover/item:translate-x-1 transition-transform">▹</span> 
                <span className="group-hover/item:text-white transition-colors">React / Next.js</span>
              </li>
              <li className="flex items-center gap-3 group/item cursor-pointer">
                <span className="text-indigo-500 group-hover/item:translate-x-1 transition-transform">▹</span> 
                <span className="group-hover/item:text-white transition-colors">Vue.js / Nuxt</span>
              </li>
              <li className="flex items-center gap-3 group/item cursor-pointer">
                <span className="text-indigo-500 group-hover/item:translate-x-1 transition-transform">▹</span> 
                <span className="group-hover/item:text-white transition-colors">TypeScript</span>
              </li>
              <li className="flex items-center gap-3 group/item cursor-pointer">
                <span className="text-indigo-500 group-hover/item:translate-x-1 transition-transform">▹</span> 
                <span className="group-hover/item:text-white transition-colors">Tailwind CSS v4</span>
              </li>
              <li className="flex items-center gap-3 group/item cursor-pointer">
                <span className="text-indigo-500 group-hover/item:translate-x-1 transition-transform">▹</span> 
                <span className="group-hover/item:text-white transition-colors">Three.js / WebGL</span>
              </li>
              <li className="flex items-center gap-3 group/item cursor-pointer">
                <span className="text-indigo-500 group-hover/item:translate-x-1 transition-transform">▹</span> 
                <span className="group-hover/item:text-white transition-colors">GSAP Animations</span>
              </li>
            </ul>
          </div>

          {/* Backend Card */}
          <div className="skill-card bg-neutral-900/40 border border-white/10 rounded-3xl p-8 md:p-10 backdrop-blur-xl transition-all duration-500 hover:bg-neutral-800/60 hover:border-purple-500/30 group relative overflow-hidden lg:translate-y-8">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 md:mb-8 flex items-center gap-3 tracking-tight">
              <span className="skill-line h-[3px] bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)] rounded-full"></span> 
              Backend
            </h3>
            <ul className="space-y-3 md:space-y-4 font-mono text-xs md:text-sm text-neutral-400">
              <li className="flex items-center gap-3 group/item cursor-pointer">
                <span className="text-purple-500 group-hover/item:translate-x-1 transition-transform">▹</span> 
                <span className="group-hover/item:text-white transition-colors">Node.js / Express</span>
              </li>
              <li className="flex items-center gap-3 group/item cursor-pointer">
                <span className="text-purple-500 group-hover/item:translate-x-1 transition-transform">▹</span> 
                <span className="group-hover/item:text-white transition-colors">Python / Django</span>
              </li>
              <li className="flex items-center gap-3 group/item cursor-pointer">
                <span className="text-purple-500 group-hover/item:translate-x-1 transition-transform">▹</span> 
                <span className="group-hover/item:text-white transition-colors">PostgreSQL / MongoDB</span>
              </li>
              <li className="flex items-center gap-3 group/item cursor-pointer">
                <span className="text-purple-500 group-hover/item:translate-x-1 transition-transform">▹</span> 
                <span className="group-hover/item:text-white transition-colors">GraphQL APIs</span>
              </li>
              <li className="flex items-center gap-3 group/item cursor-pointer">
                <span className="text-purple-500 group-hover/item:translate-x-1 transition-transform">▹</span> 
                <span className="group-hover/item:text-white transition-colors">Redis Caching</span>
              </li>
              <li className="flex items-center gap-3 group/item cursor-pointer">
                <span className="text-purple-500 group-hover/item:translate-x-1 transition-transform">▹</span> 
                <span className="group-hover/item:text-white transition-colors">WebSockets</span>
              </li>
            </ul>
          </div>

          {/* DevOps Card */}
          <div className="skill-card bg-neutral-900/40 border border-white/10 rounded-3xl p-8 md:p-10 backdrop-blur-xl transition-all duration-500 hover:bg-neutral-800/60 hover:border-emerald-500/30 group relative overflow-hidden sm:col-span-2 lg:col-span-1">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 md:mb-8 flex items-center gap-3 tracking-tight">
              <span className="skill-line h-[3px] bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)] rounded-full"></span> 
              DevOps
            </h3>
            <ul className="space-y-3 md:space-y-4 font-mono text-xs md:text-sm text-neutral-400">
              <li className="flex items-center gap-3 group/item cursor-pointer">
                <span className="text-emerald-500 group-hover/item:translate-x-1 transition-transform">▹</span> 
                <span className="group-hover/item:text-white transition-colors">Git & GitHub Actions</span>
              </li>
              <li className="flex items-center gap-3 group/item cursor-pointer">
                <span className="text-emerald-500 group-hover/item:translate-x-1 transition-transform">▹</span> 
                <span className="group-hover/item:text-white transition-colors">Docker & Kubernetes</span>
              </li>
              <li className="flex items-center gap-3 group/item cursor-pointer">
                <span className="text-emerald-500 group-hover/item:translate-x-1 transition-transform">▹</span> 
                <span className="group-hover/item:text-white transition-colors">AWS / GCP Cloud</span>
              </li>
              <li className="flex items-center gap-3 group/item cursor-pointer">
                <span className="text-emerald-500 group-hover/item:translate-x-1 transition-transform">▹</span> 
                <span className="group-hover/item:text-white transition-colors">Vercel & Netlify</span>
              </li>
              <li className="flex items-center gap-3 group/item cursor-pointer">
                <span className="text-emerald-500 group-hover/item:translate-x-1 transition-transform">▹</span> 
                <span className="group-hover/item:text-white transition-colors">Jest & Cypress</span>
              </li>
              <li className="flex items-center gap-3 group/item cursor-pointer">
                <span className="text-emerald-500 group-hover/item:translate-x-1 transition-transform">▹</span> 
                <span className="group-hover/item:text-white transition-colors">CI/CD Pipelines</span>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
