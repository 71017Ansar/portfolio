import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const projectsSectionRef = useRef(null);
  const headingRef = useRef(null);

  const projectsData = [
    {
      title: "Food Delivery Platform",
      category: "Full-Stack Application",
      description: "A comprehensive food delivery web app and administrative dashboard. Built to handle complex ordering states, user authentication, and real-time dashboard analytics for restaurant management.",
      tech: ["MongoDB", "Express", "React", "Node.js"],
      image: "/foodcartWeb.webp",
      github: "https://github.com/71017Ansar/my-food-cart"
    },
    {
      title: "Twitter Clone",
      category: "Social Media App",
      description: "A fully functional social networking platform replicating core Twitter features. Includes real-time tweeting, likes, retweets, and user follow systems orchestrated through a robust backend architecture.",
      tech: ["MongoDB", "Express", "React", "Node.js", "Socket.io"],
      image: "/twitterclone.png",
      github: "https://github.com/71017Ansar/my-food-cart"
    },
    {
      title: "Bitbucket Pipeline Dashboard",
      category: "Developer Tooling",
      description: "An elegant, real-time dashboard built to visualize Bitbucket CI/CD pipelines. Streamlines the developer experience by aggregating build states, deployment metrics, and error logs into a single intuitive interface.",
      tech: ["React.js", "Tailwind CSS", "Bitbucket API"],
      image: "/bitbucketai.png",
      github: "https://github.com/71017Ansar/bitbucket-bitpulse-demo-repo"
    },
    {
      title: "n8n AI Automation System",
      category: "Workflow Automation",
      description: "A complex automated workflow network using n8n. Features an intelligent Q&A chatbot that processes inquiries and an automated email distribution system, drastically reducing manual response times.",
      tech: ["n8n", "AI Workflows", "Webhooks", "Node.js"],
      image: "/question answer aibot.png",
      github: "#"
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      
      // 1. Heading Revealer
      gsap.fromTo(headingRef.current,
        { opacity: 0, x: -50, clipPath: 'inset(0 100% 0 0)' },
        { 
          opacity: 1, 
          x: 0, 
          clipPath: 'inset(0 0% 0 0)', 
          duration: 1.2, 
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // 2. Premium Project Card Timelines
      const projectCards = document.querySelectorAll('.project-card');
      projectCards.forEach((card, index) => {
        const isReverse = index % 2 !== 0;
        const imageBlock = card.querySelector('.project-image-block');
        const textElements = card.querySelectorAll('.project-text-stagger');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: 'top 75%',
            toggleActions: 'play none none reverse'
          }
        });

        // Image Block entrance (parallax slide)
        tl.fromTo(imageBlock, 
          { opacity: 0, x: isReverse ? 50 : -50, scale: 0.95 }, 
          { opacity: 1, x: 0, scale: 1, duration: 1.2, ease: 'power4.out' }
        );

        // Text cascade entrance
        tl.fromTo(textElements,
          { opacity: 0, y: 30, filter: 'blur(5px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8, stagger: 0.15, ease: 'power3.out' },
          '-=0.8' // overlap with image reveal
        );
      });
    }, projectsSectionRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={projectsSectionRef} className="min-h-screen px-6 md:px-24 py-32 bg-neutral-950/80 relative z-10 w-full border-t border-white/5">
      <div className="max-w-6xl mx-auto w-full">
        
        {/* Animated Heading */}
        <div className="flex items-center mb-16 md:mb-24" ref={headingRef}>
          <h2 className="text-3xl md:text-6xl font-black text-white tracking-tight">Some Things I've <span className="text-indigo-400">Built.</span></h2>
          <div className="hidden sm:block h-[2px] bg-gradient-to-r from-neutral-700 to-transparent flex-grow ml-8"></div>
        </div>

        {/* Project List */}
        <div className="space-y-24 md:space-y-40">
          {projectsData.map((project, index) => {
            const isReverse = index % 2 !== 0;

            return (
              <div key={index} className="project-card grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center relative group">
                
                {/* Image Section */}
                <div className={`project-image-block md:col-span-7 h-64 sm:h-80 md:h-[450px] rounded-2xl overflow-hidden relative shadow-2xl border border-white/10 z-10 ${isReverse ? 'md:order-2 md:col-start-6' : 'md:order-1'}`}>
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-indigo-500/20 mix-blend-overlay group-hover:bg-transparent transition-colors z-20 duration-700 pointer-events-none"></div>
                  
                  {/* Real Project Image with hover scale */}
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.05]" 
                  />
                </div>

                {/* Text Content Section */}
                <div className={`md:col-span-6 flex flex-col justify-center z-20 md:absolute ${isReverse ? 'md:left-0 md:text-left' : 'md:right-0 md:text-right'}`}>
                  
                  <p className="project-text-stagger text-indigo-400 font-mono text-xs md:text-sm mb-2 md:mb-3 tracking-widest uppercase">{project.category}</p>
                  
                  <h3 className="project-text-stagger text-2xl md:text-4xl font-bold text-white mb-4 md:mb-6 drop-shadow-md tracking-tight">{project.title}</h3>
                  
                  {/* Glassmorphism description box */}
                  <div className={`project-text-stagger bg-neutral-900/95 backdrop-blur-3xl border border-white/10 p-6 md:p-8 rounded-2xl shadow-2xl pointer-events-auto hover:border-indigo-500/40 transition-colors ${isReverse ? 'md:mr-[-10%]' : 'md:ml-[-10%]'}`}>
                    <p className="text-neutral-300 leading-relaxed text-sm md:text-base font-light">
                      {project.description}
                    </p>
                  </div>
                  
                  {/* Technology Tags */}
                  <ul className={`project-text-stagger flex flex-wrap gap-2 md:gap-3 mt-6 md:mt-8 text-neutral-400 font-mono text-[10px] md:text-xs drop-shadow-md ${isReverse ? 'justify-start' : 'md:justify-end justify-start'}`}>
                    {project.tech.map((tech, i) => (
                      <li key={i} className="px-3 py-1.5 md:px-4 md:py-2 bg-white/5 border border-white/10 rounded-full hover:text-indigo-300 hover:border-indigo-400/50 transition-colors cursor-default">
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {/* External Links */}
                  <div className={`project-text-stagger flex items-center gap-4 mt-8 ${isReverse ? 'justify-start' : 'md:justify-end justify-start'}`}>
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="group/btn flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-neutral-300 hover:text-white hover:border-indigo-500/50 hover:bg-indigo-500/10 transition-all duration-300 font-mono text-xs uppercase tracking-widest"
                    >
                      <svg className="w-5 h-5 transition-transform group-hover/btn:-translate-y-1" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.041-1.416-4.041-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                      View Code
                    </a>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
