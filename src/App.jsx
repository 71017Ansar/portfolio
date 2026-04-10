import React, { useEffect, useRef, useState } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextPlugin } from 'gsap/TextPlugin';

import Background3D from './components/Background3D';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Preloader from './components/Preloader';

gsap.registerPlugin(ScrollTrigger, TextPlugin);

export default function App() {
  const contentRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Initialize Lenis exactly once at the top level
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0, 0);

    if (!isLoaded) {
      lenis.stop(); // Lock scroll while preloader is active
    } else {
      lenis.start(); // Unlock scroll when done
    }

    return () => {
      lenis.destroy();
    };
  }, [isLoaded]);

  const scrollTo = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="w-full min-h-screen font-sans text-neutral-200">
      {!isLoaded && <Preloader onComplete={() => setIsLoaded(true)} />}
      
      <Background3D />
      <main ref={contentRef} className="relative z-10 w-full overflow-hidden">
        <Navbar scrollTo={scrollTo} />
        <Hero scrollTo={scrollTo} isLoaded={isLoaded} />
        <About />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}
