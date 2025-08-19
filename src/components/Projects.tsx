import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Sparkle } from 'phosphor-react';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  title: string;
  description: string;
  image: string;
  stats: string;
  color: string;
}

interface Partner {
  name: string;
  type: string;
}

const Projects = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);

  // useEffect(() => {
  //   const ctx = gsap.context(() => {
  //     // Original projects grid animation
  //     gsap.from('.project-card', {
  //       y: 100,
  //       opacity: 0,
  //       duration: 1,
  //       ease: 'power3.out',
  //       stagger: 0.2,
  //       scrollTrigger: {
  //         trigger: projectsRef.current,
  //         start: 'top 80%',
  //         toggleActions: 'play none none reverse'
  //       }
  //     });

  //     // Original partners carousel
  //     gsap.from('.partner-logo', {
  //       scale: 0,
  //       rotation: 180,
  //       duration: 0.8,
  //       ease: 'back.out(1.7)',
  //       stagger: 0.1,
  //       scrollTrigger: {
  //         trigger: '.partners-section',
  //         start: 'top 85%',
  //         toggleActions: 'play none none reverse'
  //       }
  //     });
  //   }, sectionRef);

  //   return () => ctx.revert();
  // }, []);

  const projects: Project[] = [
    { title: 'Sacred Incense Sticks', description: 'Handcrafted incense made from temple marigolds and roses, creating aromatic experiences while reducing waste.', image: '🪔', stats: '500+ sticks/day', color: 'from-orange-400 to-red-500' },
    { title: 'Natural Dye Collection', description: 'Eco-friendly fabric dyes extracted from flower petals, perfect for sustainable textile industry.', image: '🎨', stats: '15 color variants', color: 'from-purple-400 to-pink-500' },
    { title: 'Organic Compost', description: 'Premium plant fertilizer created from decomposed flowers, enriching soil naturally.', image: '🌱', stats: '200kg/month', color: 'from-green-400 to-emerald-500' },
    { title: 'Artisan Perfumes', description: 'Luxury fragrance oils distilled from fresh temple flowers, capturing sacred essences.', image: '🌸', stats: '25ml bottles', color: 'from-blue-400 to-purple-500' },
    { title: 'Decorative Potpourri', description: 'Beautiful dried flower arrangements for home decoration and natural air freshening.', image: '🏺', stats: 'Custom designs', color: 'from-pink-400 to-rose-500' },
    { title: 'Herbal Teas', description: 'Wellness tea blends using specific flower varieties known for their therapeutic properties.', image: '🍃', stats: '8 blends available', color: 'from-lime-400 to-green-500' }
  ];

  const partners: Partner[] = [
    { name: 'Green Earth NGO', type: 'NGO' },
    { name: "Women's Collective", type: 'SHG' },
    { name: 'Temple Trust', type: 'Religious' },
    { name: 'EcoTech Solutions', type: 'Technology' },
    { name: 'Sustainable India', type: 'Government' },
    { name: 'Youth For Change', type: 'Student' }
  ];

  return (
    <section id="projects" ref={sectionRef} className="relative py-32 bg-background overflow-hidden">
      {/* Background (original) */}
      <div className="absolute inset-0">
        <div className="absolute top-40 right-10 w-96 h-96 rounded-full opacity-5 blur-3xl" style={{ background: 'var(--gradient-primary)' }} />
        <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full opacity-5 blur-3xl" style={{ background: 'var(--gradient-secondary)' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h3 className="text-sm font-inter font-medium text-neon-violet uppercase tracking-wider mb-4">Our Creations</h3>
          <h2 className="text-4xl md:text-6xl font-poppins font-bold mb-6">
            <span className="text-gradient">From Petals to Products</span>
          </h2>
          <p className="text-xl text-foreground-muted max-w-3xl mx-auto">Discover the beautiful sustainable products created from sacred flower waste</p>
        </div>

        {/* Projects Grid */}
        <div ref={projectsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {projects.map((project, index) => (
            <div key={index} className="project-card glass-card p-8 group hover:scale-105 transition-all duration-300 cursor-pointer">
              {/* Project Icon */}
              <div className="mb-6 relative">
                <div className="text-6xl mb-4 float-animation" style={{ animationDelay: `${index * 0.5}s` }}>
                  {project.image}
                </div>
                <div className="absolute top-0 right-0">
                  <ArrowUpRight size={20} className="text-foreground-muted group-hover:text-foreground group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </div>
              </div>

              {/* Content */}
              <div className="mb-6">
                <h4 className="text-xl font-poppins font-semibold text-foreground mb-3 group-hover:text-gradient transition-all">{project.title}</h4>
                <p className="text-foreground-muted text-sm leading-relaxed mb-4">{project.description}</p>
                <div className="flex items-center gap-2">
                  <Sparkle size={16} className="text-neon-violet" />
                  <span className="text-sm font-medium text-foreground">{project.stats}</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="h-1 bg-surface rounded-full overflow-hidden">
                <div className={`h-full w-3/4 bg-gradient-to-r ${project.color} rounded-full group-hover:w-full transition-all duration-500`} />
              </div>

              {/* Hover Glow */}
              <div className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 bg-gradient-to-r ${project.color} pointer-events-none`} />
            </div>
          ))}
        </div>

        {/* Partners Section */}
        <div className="partners-section">
          <h3 className="text-2xl font-poppins font-semibold text-center mb-12 text-foreground">Our Collaborative Network</h3>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {partners.map((partner, index) => (
              <div key={index} className="partner-logo glass-card p-6 text-center group hover:scale-110 transition-transform duration-300">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full glass-card flex items-center justify-center">
                  <div className="text-lg">🤝</div>
                </div>
                <h5 className="font-inter font-medium text-foreground text-sm mb-1">{partner.name}</h5>
                <p className="text-xs text-foreground-muted">{partner.type}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-20">
          <button className="btn-neon text-lg px-8 py-4 mr-4">View All Products</button>
          <button className="glass-card px-8 py-4 rounded-2xl text-foreground-muted hover:text-foreground transition-colors duration-300">Partner With Us</button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
