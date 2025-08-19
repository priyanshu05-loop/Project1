import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowDown, Play } from 'phosphor-react';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });

    // Original hero entrance animations
    tl.from(titleRef.current, {
      y: 100,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out'
    })
      .from(
        subtitleRef.current,
        {
          y: 50,
          opacity: 0,
          duration: 1,
          ease: 'power3.out'
        },
        '-=0.6'
      )
      .from(
        ctaRef.current,
        {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out'
        },
        '-=0.4'
      );

    // Original floating particles
    gsap.to('.hero-particle', {
      y: -20,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
      stagger: 0.2
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section id="home" ref={heroRef} className="relative min-h-screen flex items-center justify-center bg-hero overflow-hidden">
      {/* Background Particles (original density) */}
      <div className="absolute inset-0">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="hero-particle absolute w-1 h-1 rounded-full opacity-40"
            style={{
              background: `hsl(${270 + i * 15} 100% 75%)`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      {/* 3D Spline Placeholder */}
      <div className="absolute inset-0 flex items-center justify-center opacity-30">
        <div className="w-96 h-96 rounded-full glass-card float-animation flex items-center justify-center">
          <div className="text-8xl">🌸</div>
        </div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        {/* Main Title */}
        <div ref={titleRef} className="mb-8">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-poppins font-bold leading-tight">
            <span className="text-gradient glow-text">Pankhudi</span>
            <br />
            <span className="text-foreground">a platform for</span>
          </h1>
          <div className="mt-4">
            <h2 className="text-2xl md:text-4xl font-inter font-light text-foreground-muted">Turning Waste into Wonder 🌸✨</h2>
          </div>
        </div>

        {/* Subtitle */}
        <div ref={subtitleRef} className="mb-12">
          <p className="text-lg md:text-xl text-foreground-muted max-w-2xl mx-auto leading-relaxed">Every petal matters 🌸✨</p>
          <p className="text-base md:text-lg text-foreground-subtle max-w-3xl mx-auto mt-4">
            A revolutionary hackathon project transforming temple flower waste into sustainable products while
            empowering communities through technology and innovation.
          </p>
        </div>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button className="btn-neon text-lg px-8 py-4 group">
            <span className="flex items-center gap-3">
              Join the Movement
              <Play size={20} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </button>

          <button className="glass-card px-8 py-4 rounded-2xl text-foreground-muted hover:text-foreground transition-colors duration-300">
            Watch Demo
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center gap-2 text-foreground-muted">
            <span className="text-sm font-inter">Explore</span>
            <ArrowDown size={20} />
          </div>
        </div>
      </div>

      {/* Gradient Orbs (original) */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full opacity-20 blur-3xl" style={{ background: 'var(--gradient-primary)' }} />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full opacity-15 blur-3xl" style={{ background: 'var(--gradient-secondary)' }} />
    </section>
  );
};

export default Hero;
