import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const aboutSectionRef = useRef(null);
  const aboutHeadingRef = useRef(null);
  const aboutText1Ref = useRef(null);
  const aboutText2Ref = useRef(null);
  const aboutImageGroupRef = useRef(null);
  const timelineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Existing About Intro Animation
      const aboutTl = gsap.timeline({
        scrollTrigger: {
          trigger: aboutSectionRef.current,
          start: "top 75%", 
          end: "bottom 50%",
          toggleActions: "play none none reverse", 
        }
      });

      const text1 = "Hello! I enjoy creating things that live on the internet. My interest in web development started back in 2021 when I decided to try editing custom Tumblr themes — turns out hacking together HTML & CSS taught me a lot about how things work under the hood!";
      const text2 = "Fast-forward to today, and I've had the privilege of working at an advertising agency, a start-up, and a huge corporation. My main focus these days is building accessible, inclusive products and immersive digital experiences.";

      aboutTl
        .fromTo(aboutHeadingRef.current, 
          { opacity: 0, x: -50 }, 
          { opacity: 1, x: 0, duration: 1, ease: "power3.out" }
        )
        .fromTo(aboutImageGroupRef.current,
          { opacity: 0, scale: 0.8, rotationY: -15 },
          { opacity: 1, scale: 1, rotationY: 0, duration: 1.2, ease: "power3.out" },
          "-=0.5"
        )
        .to(aboutText1Ref.current, { text: text1, duration: 2, ease: "none" }, "-=0.8")
        .to(aboutText2Ref.current, { text: text2, duration: 2, ease: "none" }, "+=0.2");

      // 2. Timeline Animation
      gsap.fromTo('.timeline-item', 
        { opacity: 0, x: -40 }, 
        { 
          opacity: 1, 
          x: 0, 
          duration: 0.8, 
          stagger: 0.2, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );
      
      // Line drawing animation
      gsap.fromTo('.timeline-line',
        { height: 0 },
        {
          height: '100%',
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );

    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={aboutSectionRef} className="min-h-screen flex items-center px-6 md:px-24 py-32 bg-neutral-950 relative z-10 w-full overflow-hidden border-t border-white/5">
      <div className="max-w-5xl mx-auto w-full">
        {/* Heading */}
        <div className="flex items-center mb-16" ref={aboutHeadingRef}>
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight">
            About <span className="text-indigo-500">Me.</span>
          </h2>
          <div className="hidden sm:block h-[2px] bg-gradient-to-r from-indigo-500/50 to-transparent flex-grow ml-8"></div>
        </div>
        
        {/* Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="text-base md:text-lg text-neutral-300 leading-relaxed font-light space-y-6">
            <div className="min-h-[144px]"> 
               <p ref={aboutText1Ref}></p>
            </div>
            <div className="min-h-[144px]">
               <p ref={aboutText2Ref}></p>
            </div>
          </div>

          <div className="relative group perspective-[1000px] w-full max-w-sm mx-auto">
            <div ref={aboutImageGroupRef} className="relative z-10 w-full aspect-[4/5] rounded-3xl bg-neutral-900/60 backdrop-blur-xl border border-white/10 flex items-center justify-center p-8 transition-transform lg:group-hover:-translate-y-4 lg:group-hover:translate-x-4 duration-500 shadow-2xl overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-tr before:from-indigo-500/10 before:to-transparent">
                <img 
                  src="/profile.jpg" 
                  alt="Muhammad Ansar Portfolio Profile" 
                  className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700 md:animate-slow-pan"
                />
            </div>
          </div>
        </div>

        {/* Experience & Education Timeline */}
        <div ref={timelineRef} className="mt-16 w-full relative">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-12 flex items-center gap-4">
            <svg className="w-6 h-6 md:w-8 md:h-8 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
            Experience & Education
          </h3>
          
          <div className="relative">
            {/* The vertical tracking line */}
            <div className="absolute left-[-4px] md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 md:-translate-x-1/2 rounded-full">
              <div className="timeline-line w-full bg-gradient-to-b from-indigo-500 to-purple-500"></div>
            </div>

            <div className="space-y-12">
              {/* Item 1 */}
              <div className="timeline-item relative flex flex-col md:flex-row justify-between items-center w-full">
                <div className="hidden md:block w-5/12"></div>
                {/* Desktop Dot */}
                <div className="hidden md:block absolute left-1/2 w-4 h-4 rounded-full bg-indigo-500 border-4 border-neutral-950 -translate-x-1/2 shadow-[0_0_15px_rgba(99,102,241,0.6)] z-10"></div>
                
                <div className="w-full md:w-5/12 bg-white/5 border border-white/10 p-6 md:p-8 rounded-2xl backdrop-blur-md hover:bg-white/10 transition-colors relative ml-6 md:ml-0">
                  {/* Mobile Dot */}
                  <div className="md:hidden absolute left-[-34px] top-8 w-3 h-3 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.6)]"></div>
                  
                  <div className="text-indigo-400 font-mono text-xs mb-2 uppercase tracking-widest">2024 - Present</div>
                  <h4 className="text-xl font-bold text-white mb-1">Junior Full Stack Developer</h4>
                  <p className="text-neutral-400 text-sm mb-4 font-mono">RamStack Solutions</p>
                  <p className="text-neutral-300 text-sm leading-relaxed font-light">
                    Spearheaded the development of a microservices architecture using Node.js and React. Improved application performance by 40% and mentored junior developers.
                  </p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="timeline-item relative flex flex-col md:flex-row justify-between items-center w-full">
                <div className="w-full md:w-5/12 bg-white/5 border border-white/10 p-6 md:p-8 rounded-2xl backdrop-blur-md hover:bg-white/10 transition-colors md:text-right relative ml-6 md:ml-0">
                  {/* Mobile Dot */}
                  <div className="md:hidden absolute left-[-34px] top-8 w-3 h-3 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.6)]"></div>
                  
                  <div className="text-purple-400 font-mono text-xs mb-2 uppercase tracking-widest">2022 - 2023</div>
                  <h4 className="text-xl font-bold text-white mb-1">Web Developer</h4>
                  <p className="text-neutral-400 text-sm mb-4 font-mono">Creative Digital Agency</p>
                  <p className="text-neutral-300 text-sm leading-relaxed font-light">
                    Built highly interactive marketing sites. Implemented complex WebGL experiences and won 3 Awwwards for interactive design.
                  </p>
                </div>
                {/* Desktop Dot */}
                <div className="hidden md:block absolute left-1/2 w-4 h-4 rounded-full bg-purple-500 border-4 border-neutral-950 -translate-x-1/2 shadow-[0_0_15px_rgba(168,85,247,0.6)] z-10"></div>
                <div className="hidden md:block w-5/12"></div>
              </div>

              {/* Item 3 */}
              <div className="timeline-item relative flex flex-col md:flex-row justify-between items-center w-full">
                <div className="hidden md:block w-5/12"></div>
                {/* Desktop Dot */}
                <div className="hidden md:block absolute left-1/2 w-4 h-4 rounded-full bg-emerald-500 border-4 border-neutral-950 -translate-x-1/2 shadow-[0_0_15px_rgba(16,185,129,0.6)] z-10"></div>
                
                <div className="w-full md:w-5/12 bg-white/5 border border-white/10 p-6 md:p-8 rounded-2xl backdrop-blur-md hover:bg-white/10 transition-colors relative ml-6 md:ml-0">
                   {/* Mobile Dot */}
                  <div className="md:hidden absolute left-[-34px] top-8 w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.6)]"></div>
                  
                  <div className="text-emerald-400 font-mono text-xs mb-2 uppercase tracking-widest">2021 - 2025</div>
                  <h4 className="text-xl font-bold text-white mb-1">BSc Computer Science</h4>
                  <p className="text-neutral-400 text-sm mb-4 font-mono">University of Punjab</p>
                  <p className="text-neutral-300 text-sm leading-relaxed font-light">
                    Graduated with First Class Honors. Specialized in computer graphics and human-computer interaction.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
