import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader = ({ onComplete }: PreloaderProps) => {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // Logo animation (original)
    tl.from(logoRef.current, {
      scale: 0,
      rotation: 180,
      duration: 1,
      ease: 'back.out(1.7)'
    });

    // Progress bar animation (original)
    tl.to(
      progressRef.current,
      {
        width: '100%',
        duration: 2,
        ease: 'power2.out'
      },
      '-=0.5'
    );

    // Completion sequence (original)
    tl.to(progressRef.current, { opacity: 0, duration: 0.5 })
      .to(preloaderRef.current, {
        opacity: 0,
        scale: 0.9,
        duration: 1,
        ease: 'power2.out',
        onComplete: () => onComplete()
      });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div ref={preloaderRef} className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background">
      {/* Floating particles (original density) */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="particle w-2 h-2 rounded-full"
            style={{
              background: `hsl(${270 + i * 10} 100% 75%)`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${8 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      {/* Logo */}
      <div ref={logoRef} className="relative mb-12">
        <div className="w-24 h-24 rounded-full glass-card flex items-center justify-center">
          <div className="text-4xl glow-text">🌸</div>
        </div>
        <div className="absolute -inset-4 rounded-full opacity-50 animate-pulse" style={{ background: 'var(--gradient-primary)' }} />
      </div>

      {/* Loading text */}
      <h2 className="text-2xl font-poppins font-light mb-8 glow-text">Sacred Bloom Connect</h2>

      {/* Progress bar */}
      <div className="w-80 h-1 bg-surface rounded-full overflow-hidden">
        <div ref={progressRef} className="h-full w-0 progress-glow" />
      </div>

      <p className="text-foreground-muted text-sm mt-4 font-inter">Loading the future of sustainability...</p>
    </div>
  );
};

export default Preloader;
