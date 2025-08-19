import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Heart, Leaf } from 'phosphor-react';

const Footer = () => {
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Original floating petals animation
    gsap.to('.footer-petal', {
      y: -20,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
      stagger: 0.3
    });
  }, []);

  return (
    <footer ref={footerRef} className="relative py-16 bg-background overflow-hidden">
      {/* Background Petals (original density) */}
      <div className="absolute inset-0 opacity-30">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className="footer-petal absolute text-2xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`
            }}
          >
            🌸
          </div>
        ))}
      </div>

      {/* Gradient Background */}
      <div className="absolute inset-0 opacity-5" style={{ background: 'var(--gradient-primary)' }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center">
                <span className="text-lg">🌸</span>
              </div>
              <div>
                <h3 className="text-xl font-poppins font-bold text-gradient">Sacred Bloom Connect</h3>
                <p className="text-sm text-foreground-muted">Sustainable Innovation Movement</p>
              </div>
            </div>

            <p className="text-foreground-muted leading-relaxed mb-6 max-w-md">
              Transforming temple flower waste into sustainable products while empowering communities through technology and innovation.
            </p>

            <div className="flex items-center gap-2 text-sm text-foreground-muted">
              <span>Made with</span>
              <Heart size={16} className="text-red-400 animate-pulse" />
              <span>for a</span>
              <Leaf size={16} className="text-green-400" />
              <span>sustainable future</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-poppins font-semibold text-foreground mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['About', 'Process', 'Impact', 'Projects', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-foreground-muted hover:text-foreground transition-colors duration-300 text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Innovation */}
          <div>
            <h4 className="text-lg font-poppins font-semibold text-foreground mb-6">Innovation</h4>
            <ul className="space-y-3 text-sm text-foreground-muted">
              <li>IoT Smart Bins</li>
              <li>AI Analytics</li>
              <li>QR Code System</li>
              <li>Blockchain Tracking</li>
              <li>Mobile App</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm text-foreground-muted mb-4 md:mb-0">© 2024 Sacred Bloom Connect. All rights reserved.</div>

          <div className="flex items-center gap-6 text-sm text-foreground-muted">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-foreground transition-colors">Hackathon Project</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
