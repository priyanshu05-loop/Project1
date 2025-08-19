import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LocomotiveScroll from 'locomotive-scroll';
import 'locomotive-scroll/dist/locomotive-scroll.css';

// Components (eager imports - original behavior)
import Preloader from '../components/Preloader';
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import About from '../components/About';
import Process from '../components/Process';
import Impact from '../components/Impact';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

gsap.registerPlugin(ScrollTrigger);

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const locomotiveScrollRef = useRef<LocomotiveScroll | null>(null);

  useEffect(() => {
    if (!isLoading && scrollRef.current) {
      // Original Locomotive settings
      locomotiveScrollRef.current = new LocomotiveScroll({
        el: scrollRef.current,
        smooth: true,
        multiplier: 1,
        class: 'is-revealed',
        scrollbarContainer: scrollRef.current,
        getDirection: true,
        smartphone: { smooth: true },
        tablet: { smooth: true }
      });

      locomotiveScrollRef.current.on('scroll', () => {
        ScrollTrigger.update();
      });

      const handleResize = () => {
        locomotiveScrollRef.current?.update();
      };

      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
        locomotiveScrollRef.current?.destroy();
      };
    }
  }, [isLoading]);

  const handlePreloaderComplete = () => setIsLoading(false);

  if (isLoading) {
    return <Preloader onComplete={handlePreloaderComplete} />;
  }

  return (
    <div className="relative">
      <Navigation />

      <div ref={scrollRef} data-scroll-container className="overflow-hidden">
        <main>
          <Hero />
          <About />
          <Process />
          <Impact />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
