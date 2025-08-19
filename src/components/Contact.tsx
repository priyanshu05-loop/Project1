import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Envelope, MapPin, Phone, PaperPlaneTilt, InstagramLogo, TwitterLogo, LinkedinLogo, GithubLogo } from 'phosphor-react';

gsap.registerPlugin(ScrollTrigger);

interface FormData {
  name: string;
  email: string;
  involvement: string;
  message: string;
}

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', involvement: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // useEffect(() => {
  //   const ctx = gsap.context(() => {
  //     // Original form animation
  //     gsap.from('.contact-form', {
  //       x: -100,
  //       opacity: 0,
  //       duration: 1.2,
  //       ease: 'power3.out',
  //       scrollTrigger: { trigger: formRef.current, start: 'top 80%', toggleActions: 'play none none reverse' }
  //     });

  //     // Original contact info animation
  //     gsap.from('.contact-info', {
  //       x: 100,
  //       opacity: 0,
  //       duration: 1.2,
  //       ease: 'power3.out',
  //       scrollTrigger: { trigger: formRef.current, start: 'top 80%', toggleActions: 'play none none reverse' }
  //     });

  //     // Original form inputs stagger
  //     gsap.from('.form-input', {
  //       y: 30,
  //       opacity: 0,
  //       duration: 0.8,
  //       ease: 'power3.out',
  //       stagger: 0.1,
  //       scrollTrigger: { trigger: formRef.current, start: 'top 75%', toggleActions: 'play none none reverse' }
  //     });
  //   }, sectionRef);

  //   return () => ctx.revert();
  // }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Original confetti animation
    gsap.fromTo(
      '.confetti',
      { y: 0, opacity: 1, scale: 0 },
      { y: -200, opacity: 0, scale: 1, duration: 2, ease: 'power2.out', stagger: 0.1 }
    );

    setIsSubmitting(false);
    setFormData({ name: '', email: '', involvement: '', message: '' });
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    { icon: Envelope, label: 'Email', value: 'hello@sacredbloom.eco', color: 'text-blue-400' },
    { icon: Phone, label: 'Phone', value: '+91 (555) 123-4567', color: 'text-green-400' },
    { icon: MapPin, label: 'Location', value: 'Innovation Hub, Tech City', color: 'text-purple-400' }
  ];

  const socialLinks = [
    { icon: InstagramLogo, href: '#', color: 'text-pink-400' },
    { icon: TwitterLogo, href: '#', color: 'text-blue-400' },
    { icon: LinkedinLogo, href: '#', color: 'text-blue-600' },
    { icon: GithubLogo, href: '#', color: 'text-gray-400' }
  ];

  return (
    <section id="contact" ref={sectionRef} className="relative py-32 bg-background-secondary overflow-hidden">
      {/* Background (original) */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ background: 'var(--gradient-primary)' }} />
        <div className="absolute bottom-40 right-10 w-80 h-80 rounded-full opacity-10 blur-3xl" style={{ background: 'var(--gradient-secondary)' }} />
      </div>

      {/* Floating Confetti (original density) */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="confetti absolute" style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}>
            🌸
          </div>
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h3 className="text-sm font-inter font-medium text-neon-violet uppercase tracking-wider mb-4">Get Involved</h3>
          <h2 className="text-4xl md:text-6xl font-poppins font-bold mb-6">
            <span className="text-gradient">Join Our Sacred Mission</span>
          </h2>
          <p className="text-xl text-foreground-muted max-w-3xl mx-auto">
            Be part of the sustainable revolution. Every contribution matters in our journey to transform waste into wonder.
          </p>
        </div>

        <div ref={formRef} className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Form */}
          <div className="contact-form">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="form-input">
                <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-surface border border-border rounded-xl focus:border-neon-violet focus:ring-1 focus:ring-neon-violet transition-colors text-foreground"
                  placeholder="Your full name"
                />
              </div>

              <div className="form-input">
                <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-surface border border-border rounded-xl focus:border-neon-violet focus:ring-1 focus:ring-neon-violet transition-colors text-foreground"
                  placeholder="your@email.com"
                />
              </div>

              <div className="form-input">
                <label className="block text-sm font-medium text-foreground mb-2">How would you like to help?</label>
                <select
                  name="involvement"
                  value={formData.involvement}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-surface border border-border rounded-xl focus:border-neon-violet focus:ring-1 focus:ring-neon-violet transition-colors text-foreground"
                >
                  <option value="">Select your involvement</option>
                  <option value="volunteer">Volunteer</option>
                  <option value="donate">Donate Resources</option>
                  <option value="collaborate">Business Collaboration</option>
                  <option value="research">Research Partnership</option>
                  <option value="spread">Spread Awareness</option>
                </select>
              </div>

              <div className="form-input">
                <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={5}
                  className="w-full px-4 py-3 bg-surface border border-border rounded-xl focus:border-neon-violet focus:ring-1 focus:ring-neon-violet transition-colors text-foreground resize-none"
                  placeholder="Tell us more about your ideas or questions..."
                />
              </div>

              <button type="submit" disabled={isSubmitting} className={`w-full btn-neon py-4 flex items-center justify-center gap-3 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}>
                {isSubmitting ? <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" /> : <PaperPlaneTilt size={20} />}
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="contact-info space-y-8">
            <div className="glass-card p-8">
              <h4 className="text-xl font-poppins font-semibold text-foreground mb-6">Get in Touch</h4>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full bg-surface flex items-center justify-center ${info.color}`}>
                      <info.icon size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-foreground-muted">{info.label}</p>
                      <p className="text-foreground font-medium">{info.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-8">
              <h4 className="text-xl font-poppins font-semibold text-foreground mb-6">Follow Our Journey</h4>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <a key={index} href={social.href} className={`w-12 h-12 rounded-full bg-surface flex items-center justify-center ${social.color} hover:scale-110 transition-transform duration-300`}>
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
              <p className="text-foreground-muted text-sm mt-4">Stay updated with our latest innovations and impact stories</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
