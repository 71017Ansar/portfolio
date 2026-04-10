import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const contactSectionRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: contactSectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse'
        }
      });

      // Heading and Subtext Reveal
      tl.fromTo('.contact-reveal',
        { opacity: 0, y: 40, filter: 'blur(10px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, stagger: 0.2, ease: 'power4.out' }
      );

      // Contact Cards Cascade
      tl.fromTo('.contact-card-anim',
        { opacity: 0, scale: 0.8, y: 30 },
        { 
          opacity: 1, 
          scale: 1, 
          y: 0, 
          duration: 0.8, 
          stagger: 0.1, 
          ease: 'back.out(1.7)' 
        },
        '-=0.6'
      );

      // Badge Reveal
      tl.fromTo('.badge-anim',
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.6, stagger: 0.2, ease: 'power2.out' },
        '-=0.4'
      );

    }, contactSectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={contactSectionRef} className="min-h-screen flex items-center justify-center px-6 md:px-24 py-32 bg-neutral-950 relative z-10 w-full border-t border-white/5 overflow-hidden">
      
      {/* Premium Background Accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[160px] pointer-events-none opacity-50"></div>
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div ref={containerRef} className="max-w-4xl w-full text-center relative z-10">
        
        {/* Header Section */}
        <div className="mb-12 md:mb-16">
          <p className="contact-reveal text-indigo-400 font-mono mb-4 text-xs md:text-sm tracking-[0.3em] uppercase">04. What's Next?</p>
          <h2 className="contact-reveal text-4xl sm:text-6xl md:text-8xl font-black text-white tracking-tighter mb-6 md:mb-8 leading-none">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Touch.</span>
          </h2>
          <p className="contact-reveal text-base md:text-xl max-w-2xl mx-auto font-light leading-relaxed text-neutral-400">
            I'm currently looking for new opportunities and freelance projects. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </div>

        {/* Contact Links Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-16 md:mb-20">
          
          <a href="mailto:hello@yourdomain.com" className="contact-card-anim group p-6 md:p-8 rounded-2xl md:rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md hover:bg-white/[0.08] hover:border-indigo-500/50 transition-all duration-500 text-center">
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mx-auto mb-4 md:mb-6 group-hover:scale-110 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-500">
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
            </div>
            <h4 className="text-white font-bold text-lg mb-1 md:mb-2">Email</h4>
            <p className="text-neutral-500 font-mono text-[10px] md:text-sm break-all">alimuhammadansar31@gmail.com</p>
          </a>

          <a href="tel:+1234567890" className="contact-card-anim group p-6 md:p-8 rounded-2xl md:rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md hover:bg-white/[0.08] hover:border-purple-500/50 transition-all duration-500 text-center">
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400 mx-auto mb-4 md:mb-6 group-hover:scale-110 group-hover:bg-purple-500 group-hover:text-white transition-all duration-500">
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
            </div>
            <h4 className="text-white font-bold text-lg mb-1 md:mb-2">Phone</h4>
            <p className="text-neutral-500 font-mono text-[10px] md:text-sm">+92 (321) 4946194</p>
          </a>

          <a href="https://www.linkedin.com/in/muhammadansarali/" target="_blank" rel="noopener noreferrer" className="contact-card-anim group p-6 md:p-8 rounded-2xl md:rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md hover:bg-white/[0.08] hover:border-blue-500/50 transition-all duration-500 text-center sm:col-span-2 lg:col-span-1">
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 mx-auto mb-4 md:mb-6 group-hover:scale-110 group-hover:bg-blue-500 group-hover:text-white transition-all duration-500">
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </div>
            <h4 className="text-white font-bold text-lg mb-1 md:mb-2">LinkedIn</h4>
            <p className="text-neutral-500 font-mono text-[10px] md:text-sm">Let's Connect</p>
          </a>

        </div>

        {/* Calls to Action */}
        <div className="flex flex-col items-center gap-8">
          <div className="badge-anim flex flex-wrap items-center justify-center gap-4 md:gap-6 mt-4">
            <span className="text-neutral-600 font-mono text-[10px] uppercase tracking-widest w-full mb-2">Available on</span>
            <a href="#" className="px-5 py-2.5 md:px-6 md:py-3 bg-[#14a800]/5 border border-[#14a800]/20 text-[#14a800] rounded-xl font-bold hover:bg-[#14a800] hover:text-white transition-all duration-500 text-sm md:text-base">Upwork</a>
            <a href="#" className="px-5 py-2.5 md:px-6 md:py-3 bg-[#1dbf73]/5 border border-[#1dbf73]/20 text-[#1dbf73] rounded-xl font-bold hover:bg-[#1dbf73] hover:text-white transition-all duration-500 text-sm md:text-base">Fiverr</a>
          </div>
        </div>

      </div>
    </section>
  );
}
