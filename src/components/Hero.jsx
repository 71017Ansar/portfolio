import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { TextPlugin } from 'gsap/TextPlugin';

gsap.registerPlugin(TextPlugin);

export default function Hero({ scrollTo, isLoaded }) {
  const heroRef = useRef(null);
  const nameRef = useRef(null);

  useEffect(() => {
    if (isLoaded) {
      // Entrance animation for the container
      gsap.fromTo(heroRef.current, 
        { opacity: 0, y: 100 }, 
        { opacity: 1, y: 0, duration: 1.5, ease: 'power4.out', delay: 0.2 }
      );

      // Continuous looping typewriter effect 
      const words = ["Muhammad Ansar.", "Full-Stack Developer.", "AI Automation Expert."];
      let mainTimeline = gsap.timeline({ repeat: -1 });

      words.forEach(word => {
        let textTimeline = gsap.timeline({
          repeat: 1,
          yoyo: true,
          repeatDelay: 2
        });

        textTimeline.to(nameRef.current, {
          duration: 1.5,
          text: word,
          ease: "none",
        });

        mainTimeline.add(textTimeline);
      });
    }
  }, [isLoaded]);

  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center px-6 md:px-24 pt-32 md:pt-20">
      <div className="max-w-4xl" ref={heroRef}>
        <p className="text-indigo-400 font-mono mb-4 tracking-wider text-sm md:text-base">Hi, my name is</p>
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-black mb-4 tracking-tighter text-white leading-[0.9] flex items-center">
          <span ref={nameRef}></span>
          <span className="inline-block w-[3px] h-[0.8em] bg-indigo-500 ml-2 animate-pulse"></span>
        </h1>
        <h2 className="text-3xl sm:text-5xl md:text-7xl font-bold mb-8 text-neutral-500 tracking-tight leading-[1.1]">
          I architect digital experiences that empower people and change lives.
        </h2>
        <p className="text-lg md:text-xl max-w-2xl text-neutral-400 leading-relaxed mb-12 font-light">
          I'm an expert in architecting high-end full-stack systems and workflow automations. From pixel-perfect frontends to complex backend architectures, I thrive on turning sophisticated ideas into powerful digital reality.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <button onClick={() => scrollTo('projects')} className="w-full sm:w-auto px-8 py-5 bg-indigo-500 text-white rounded-xl hover:bg-indigo-600 transition-all font-mono tracking-wide cursor-pointer shadow-lg shadow-indigo-500/30 font-bold active:scale-95">
            Check out my work
          </button>
          <a href="/Muhammad_Ansar_Resume.pdf" download="Muhammad_Ansar_Resume.pdf" className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-5 border border-neutral-600 text-neutral-300 rounded-xl hover:border-white hover:text-white transition-all font-mono tracking-wide bg-white/5 backdrop-blur-sm group active:scale-95">
            <svg className="w-5 h-5 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
            Download Resume
          </a>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer opacity-50 hover:opacity-100 transition-opacity hidden md:block" onClick={() => scrollTo('about')}>
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
      </div>
    </section>
  );
}

