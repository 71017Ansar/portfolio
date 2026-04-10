import React, { useEffect, useRef, useState } from 'react';
import { useProgress } from '@react-three/drei';
import gsap from 'gsap';

export default function Preloader({ onComplete }) {
  const { progress } = useProgress();
  const [displayProgress, setDisplayProgress] = useState(0);
  
  const containerRef = useRef(null);
  const wrapperRef = useRef(null);
  const textRef = useRef(null);
  const percentRef = useRef(null);
  const barRef = useRef(null);

  // We want the premium feel, so we ensure the preloader takes at least 2 seconds
  // even if the 3D assets load almost instantly.
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Simulate slow start + catch up to actual progress
      gsap.to({ val: displayProgress }, {
        val: Math.max(progress, 15), // Ensure it at least ticks up
        duration: 1,
        ease: "power2.out",
        onUpdate: function () {
          setDisplayProgress(Math.round(this.targets()[0].val));
        }
      });
    });
    return () => ctx.revert();
  }, [progress]);

  // When we finally hit 100%, trigger the out-animation
  useEffect(() => {
    if (displayProgress >= 100) {
      const tl = gsap.timeline({
        onComplete: onComplete,
        delay: 0.2 // Tiny pause at 100%
      });

      tl.to(textRef.current, { opacity: 0, y: -20, duration: 0.6, ease: 'power3.inOut' })
        .to(percentRef.current, { opacity: 0, scale: 1.2, duration: 0.6, ease: 'power3.inOut' }, "<")
        .to(barRef.current, { opacity: 0, duration: 0.3 }, "<")
        .to(wrapperRef.current, { 
          yPercent: -100, 
          duration: 1.2, 
          ease: 'power4.inOut',
          borderBottomLeftRadius: '50%',
          borderBottomRightRadius: '50%'
        }, "+=0.1")
        .set(containerRef.current, { display: 'none' });
    }
  }, [displayProgress, onComplete]);

  // Force progress to 100 after 2.5 seconds regardless, to prevent infinite hanging
  useEffect(() => {
    const fallbackTimer = setTimeout(() => {
      gsap.to({ val: displayProgress }, {
        val: 100,
        duration: 1,
        onUpdate: function () {
          setDisplayProgress(Math.round(this.targets()[0].val));
        }
      });
    }, 2500);
    return () => clearTimeout(fallbackTimer);
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none">
      <div ref={wrapperRef} className="absolute inset-0 bg-[#050510] flex flex-col items-center justify-center overflow-hidden w-full h-full origin-top">
        
        {/* Animated Background Orbs for Premium Feel */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

        <div className="relative z-10 flex flex-col items-center">
          <div ref={textRef} className="text-indigo-400 font-mono text-xs tracking-[0.3em] mb-6 flex items-center gap-2">
            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-ping"></span>
            INITIALIZING <span className="opacity-50">CANVAS_</span>
          </div>
          
          <div ref={percentRef} className="text-7xl md:text-9xl font-black text-white tracking-tighter flex items-end">
            <span className="tabular-nums opacity-90">{displayProgress}</span>
            <span className="text-3xl md:text-5xl text-indigo-500 mb-2 md:mb-4 ml-1">%</span>
          </div>
          
          {/* Progress Bar Container */}
          <div ref={barRef} className="w-64 h-[2px] bg-white/10 mt-12 overflow-hidden relative">
            <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-200 ease-out" 
              style={{ width: `${displayProgress}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}
