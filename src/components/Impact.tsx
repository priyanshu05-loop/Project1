import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Leaf, CloudSnow, Users, GraduationCap, Tree, Recycle } from 'phosphor-react';

gsap.registerPlugin(ScrollTrigger);

interface Counters {
  flowers: number;
  co2: number;
  jobs: number;
  students: number;
  products: number;
  waste: number;
}

const Impact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [counters, setCounters] = useState<Counters>({ flowers: 0, co2: 0, jobs: 0, students: 0, products: 0, waste: 0 });

  // useEffect(() => {
  //   const ctx = gsap.context(() => {
  //     // Original counter animation
  //     const startCounting = () => {
  //       const targets = { flowers: 1000, co2: 500, jobs: 150, students: 2500, products: 50, waste: 85 };
  //       Object.keys(targets).forEach((key) => {
  //         gsap.to(counters, {
  //           duration: 2,
  //           [key]: targets[key as keyof typeof targets],
  //           ease: 'power2.out',
  //           onUpdate: function () {
  //             setCounters({ ...this.targets() });
  //           }
  //         });
  //       });
  //     };

  //     ScrollTrigger.create({ trigger: statsRef.current, start: 'top 80%', onEnter: startCounting, once: true });

  //     // Original cards animation
  //     gsap.from('.impact-card', {
  //       y: 80,
  //       opacity: 0,
  //       duration: 1,
  //       ease: 'power3.out',
  //       stagger: 0.15,
  //       scrollTrigger: { trigger: statsRef.current, start: 'top 85%', toggleActions: 'play none none reverse' }
  //     });
  //   }, sectionRef);

  //   return () => ctx.revert();
  // }, []);

  const impactStats = [
    { value: Math.round(counters.flowers), unit: 'kg', label: 'Flowers Saved', sublabel: 'Per Month', icon: Leaf, color: 'text-emerald-400', gradient: 'from-emerald-400 to-green-500' },
    { value: Math.round(counters.co2), unit: 'kg', label: 'CO₂ Reduced', sublabel: 'Monthly Impact', icon: CloudSnow, color: 'text-blue-400', gradient: 'from-blue-400 to-cyan-500' },
    { value: Math.round(counters.jobs), unit: '+', label: 'Jobs Created', sublabel: 'Women & NGOs', icon: Users, color: 'text-pink-400', gradient: 'from-pink-400 to-rose-500' },
    { value: Math.round(counters.students), unit: '+', label: 'Students Engaged', sublabel: 'In Sustainability', icon: GraduationCap, color: 'text-purple-400', gradient: 'from-purple-400 to-violet-500' },
    { value: Math.round(counters.products), unit: '+', label: 'Product Types', sublabel: 'Created Daily', icon: Tree, color: 'text-lime-400', gradient: 'from-lime-400 to-green-500' },
    { value: Math.round(counters.waste), unit: '%', label: 'Waste Reduction', sublabel: 'Target Achieved', icon: Recycle, color: 'text-orange-400', gradient: 'from-orange-400 to-amber-500' }
  ];

  return (
    <section id="impact" ref={sectionRef} className="relative py-32 bg-background-secondary overflow-hidden">
      {/* Background (original) */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-80 h-80 rounded-full opacity-10 blur-3xl" style={{ background: 'var(--gradient-primary)' }} />
        <div className="absolute bottom-40 left-20 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ background: 'var(--gradient-secondary)' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h3 className="text-sm font-inter font-medium text-neon-violet uppercase tracking-wider mb-4">Our Impact</h3>
          <h2 className="text-4xl md:text-6xl font-poppins font-bold mb-6">
            <span className="text-gradient">Measuring Sacred Change</span>
          </h2>
          <p className="text-xl text-foreground-muted max-w-3xl mx-auto">Real-time data showing the environmental and social impact of our sustainable innovation movement</p>
        </div>

        {/* Impact Dashboard */}
        <div ref={statsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {impactStats.map((stat, index) => (
            <div key={index} className="impact-card glass-card p-8 text-center group hover:scale-105 transition-all duration-300 hover:shadow-xl">
              {/* Icon */}
              <div className="mb-6 relative">
                <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-r ${stat.gradient} p-4 group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon size={32} className="text-white" />
                </div>
                <div className="absolute inset-0 w-16 h-16 mx-auto rounded-full opacity-30 blur-lg group-hover:opacity-50 transition-opacity" style={{ background: `var(--glow-${stat.color.split('-')[1]})` }} />
              </div>

              {/* Value */}
              <div className="mb-4">
                <div className="flex items-baseline justify-center gap-1">
                  <span className={`text-4xl md:text-5xl font-poppins font-bold ${stat.color} glow-text`}>{stat.value}</span>
                  <span className="text-lg text-foreground-muted font-medium">{stat.unit}</span>
                </div>
              </div>

              {/* Label */}
              <div>
                <h4 className="text-lg font-poppins font-semibold text-foreground mb-1">{stat.label}</h4>
                <p className="text-sm text-foreground-muted">{stat.sublabel}</p>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ background: `var(--gradient-hero)` }} />
            </div>
          ))}
        </div>

        {/* Live Updates Badge */}
        <div className="flex justify-center mt-16">
          <div className="glass-card px-6 py-3 rounded-full flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm text-foreground-muted font-inter">Live data updates every 24 hours</span>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button className="btn-neon text-lg px-8 py-4">View Detailed Analytics</button>
        </div>
      </div>
    </section>
  );
};

export default Impact;
