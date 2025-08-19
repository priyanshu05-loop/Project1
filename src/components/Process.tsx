import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, QrCode, Cpu, Shuffle, Handshake, Users, ChartLine } from 'phosphor-react';

gsap.registerPlugin(ScrollTrigger);

interface ProcessStep {
  title: string;
  description: string;
  icon: React.ComponentType<{ size: number | string; className?: string }>;
  color: string;
}

const Process = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  // useEffect(() => {
  //   const ctx = gsap.context(() => {
  //     // Original process cards animation
  //     gsap.from('.process-card', {
  //       y: 100,
  //       opacity: 0,
  //       duration: 1,
  //       ease: 'power3.out',
  //       stagger: 0.2,
  //       scrollTrigger: {
  //         trigger: timelineRef.current,
  //         start: 'top 80%',
  //         end: 'bottom 20%',
  //         toggleActions: 'play none none reverse'
  //       }
  //     });

  //     // Original timeline line animation
  //     gsap.from('.timeline-line', {
  //       scaleX: 0,
  //       duration: 2,
  //       ease: 'power2.out',
  //       scrollTrigger: {
  //         trigger: timelineRef.current,
  //         start: 'top 70%',
  //         toggleActions: 'play none none reverse'
  //       }
  //     });
  //   }, sectionRef);

  //   return () => ctx.revert();
  // }, []);

  const processSteps: ProcessStep[] = [
    { title: 'Collection at Temples', description: 'Smart collection bins placed at temples and markets to gather fresh flower waste', icon: MapPin, color: 'text-emerald-400' },
    { title: 'QR Code Reporting', description: 'Citizens scan QR codes to report bin status and track collection progress', icon: QrCode, color: 'text-blue-400' },
    { title: 'IoT Smart Monitoring', description: 'Sensors monitor bin capacity, moisture levels, and optimal collection timing', icon: Cpu, color: 'text-purple-400' },
    { title: 'AI Supply-Demand Matching', description: 'Machine learning algorithms optimize collection routes and predict product demand', icon: Shuffle, color: 'text-pink-400' },
    { title: 'NGO Partnerships', description: 'Collaboration with local NGOs for processing and women empowerment programs', icon: Handshake, color: 'text-orange-400' },
    { title: 'Youth Engagement', description: 'NSS students drive awareness campaigns and sustainable sales initiatives', icon: Users, color: 'text-lime-400' },
    { title: 'Impact Analytics', description: 'Gamified reports showing environmental impact and community benefits', icon: ChartLine, color: 'text-cyan-400' }
  ];

  return (
    <section id="process" ref={sectionRef} className="relative py-32 bg-background overflow-hidden">
      {/* Background (original) */}
      <div className="absolute inset-0">
        <div className="absolute top-40 left-10 w-96 h-96 rounded-full opacity-5 blur-3xl" style={{ background: 'var(--gradient-primary)' }} />
        <div className="absolute bottom-20 right-10 w-72 h-72 rounded-full opacity-5 blur-3xl" style={{ background: 'var(--gradient-secondary)' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h3 className="text-sm font-inter font-medium text-neon-violet uppercase tracking-wider mb-4">How It Works</h3>
          <h2 className="text-4xl md:text-6xl font-poppins font-bold mb-6">
            <span className="text-gradient">Our Sacred Journey</span>
          </h2>
          <p className="text-xl text-foreground-muted max-w-3xl mx-auto">
            From temple waste to sustainable wonder - a 7-step process powered by technology and community
          </p>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Desktop Timeline */}
          <div className="hidden lg:block">
            <div className="relative">
              {/* Timeline Line */}
              <div className="timeline-line absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-neon-violet to-neon-pink transform -translate-y-1/2 origin-left" />

              {/* Process Steps */}
              <div className="grid grid-cols-7 gap-4">
                {processSteps.map((step, index) => (
                  <div key={index} className="process-card relative">
                    {/* Step Number */}
                    <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full glass-card flex items-center justify-center text-sm font-bold text-foreground z-10">
                      {index + 1}
                    </div>

                    {/* Card */}
                    <div className="glass-card p-6 text-center h-64 flex flex-col justify-center mt-8 group hover:scale-105 transition-transform duration-300">
                      <step.icon size={32} className={`mx-auto mb-4 ${step.color}`} />
                      <h4 className="font-poppins font-semibold text-foreground mb-2 text-sm">{step.title}</h4>
                      <p className="text-xs text-foreground-muted leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Timeline */}
          <div className="lg:hidden space-y-8">
            {processSteps.map((step, index) => (
              <div key={index} className="process-card flex items-start gap-6">
                <div className="flex-shrink-0 w-16 h-16 rounded-full glass-card flex items-center justify-center">
                  <step.icon size={24} className={step.color} />
                </div>
                <div className="flex-1 glass-card p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-sm font-bold text-neon-violet">Step {index + 1}</span>
                  </div>
                  <h4 className="font-poppins font-semibold text-foreground mb-2">{step.title}</h4>
                  <p className="text-foreground-muted text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-20">
          <button className="btn-neon text-lg px-8 py-4">See Process in Action</button>
        </div>
      </div>
    </section>
  );
};

export default Process;
