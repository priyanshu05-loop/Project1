import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Leaf, Cpu, QrCode, Recycle, Heart, TrendUp } from 'phosphor-react';

gsap.registerPlugin(ScrollTrigger);

interface TechIcon {
  Icon: React.ComponentType<{ size: number | string; className?: string }>;
  label: string;
  color: string;
}

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const iconsRef = useRef<HTMLDivElement>(null);

  // useEffect(() => {
  //   const ctx = gsap.context(() => {
  //     // Original main content animation
  //     gsap.from(contentRef.current, {
  //       y: 100,
  //       opacity: 0,
  //       duration: 1.2,
  //       ease: 'power3.out',
  //       scrollTrigger: {
  //         trigger: sectionRef.current,
  //         start: 'top 80%',
  //         end: 'bottom 20%',
  //         toggleActions: 'play none none reverse'
  //       }
  //     });

  //     // Original icons stagger animation
  //     gsap.from('.tech-icon', {
  //       scale: 0,
  //       rotation: 180,
  //       duration: 0.8,
  //       ease: 'back.out(1.7)',
  //       stagger: 0.2,
  //       scrollTrigger: {
  //         trigger: iconsRef.current,
  //         start: 'top 85%',
  //         toggleActions: 'play none none reverse'
  //       }
  //     });
  //   }, sectionRef);

  //   return () => ctx.revert();
  // }, []);

  const techIcons: TechIcon[] = [
    { Icon: Cpu, label: 'IoT', color: 'text-blue-400' },
    { Icon: QrCode, label: 'QR Tech', color: 'text-green-400' },
    { Icon: TrendUp, label: 'AI Analytics', color: 'text-purple-400' },
    { Icon: Recycle, label: 'Circular Economy', color: 'text-emerald-400' },
    { Icon: Heart, label: 'Community', color: 'text-pink-400' },
    { Icon: Leaf, label: 'Sustainability', color: 'text-lime-400' }
  ];

  return (
    <section id="about" ref={sectionRef} className="relative py-32 bg-background-secondary overflow-hidden">
      {/* Background Elements (original) */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-64 h-64 rounded-full opacity-10 blur-3xl" style={{ background: 'var(--gradient-primary)' }} />
        <div className="absolute bottom-32 right-20 w-80 h-80 rounded-full opacity-10 blur-3xl" style={{ background: 'var(--gradient-secondary)' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div ref={contentRef}>
            <div className="mb-8">
              <h3 className="text-sm font-inter font-medium text-neon-violet uppercase tracking-wider mb-4">About Our Mission</h3>
              <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-6">
                <span className="text-gradient">Transforming Sacred Waste</span>
                <br />
                <span className="text-foreground">Into Sustainable Solutions</span>
              </h2>
            </div>

            <div className="space-y-6 text-foreground-muted text-lg leading-relaxed">
              <p>
                Sacred Bloom Connect revolutionizes how we handle temple flower waste, transforming what was once discarded into valuable, sustainable products that benefit both the environment and local communities.
              </p>

              <p>
                Through cutting-edge IoT sensors, AI-powered analytics, and blockchain transparency, we've created an ecosystem that turns temple offerings into incense sticks, natural dyes, organic compost, and artisanal perfumes.
              </p>

              <p>
                Our mission extends beyond waste management—we're building a movement that empowers women self-help groups, engages youth in sustainability, and creates meaningful partnerships with NGOs and government initiatives.
              </p>
            </div>

            <div className="mt-8">
              <button className="btn-neon">Learn Our Story</button>
            </div>
          </div>

          {/* Right - 3D Visualization Placeholder */}
          <div className="relative">
            <div className="glass-card h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4 float-animation">🌸➡️🔄➡️🌿</div>
                <p className="text-foreground-muted font-inter">Interactive 3D Process Visualization</p>
                <p className="text-sm text-foreground-subtle mt-2">Spline 3D Model Coming Soon</p>
              </div>
            </div>
          </div>
        </div>

        {/* Technology Icons */}
        <div ref={iconsRef} className="mt-24">
          <h3 className="text-2xl font-poppins font-semibold text-center mb-12 text-foreground">Technologies & Approaches</h3>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {techIcons.map(({ Icon, label, color }) => (
              <div key={label} className="tech-icon glass-card p-6 text-center group hover:scale-110 transition-transform duration-300">
                <Icon size={40} className={`mx-auto mb-3 ${color} group-hover:scale-125 transition-transform`} />
                <p className="text-sm font-inter text-foreground-muted group-hover:text-foreground transition-colors">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
