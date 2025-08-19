import { useState, useEffect } from 'react';
import { List, X, QrCode } from 'phosphor-react';
import { gsap } from 'gsap';
import { Link } from 'react-router-dom';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const menuItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Process', href: '#process' },
    { label: 'Impact', href: '#impact' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' }
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'glass-card backdrop-blur-xl' : ''
      }`}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full glass-card flex items-center justify-center">
                <span className="text-lg">🌸</span>
              </div>
              <span className="text-xl font-poppins font-semibold glow-text ">
                Pankhudi
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-foreground-muted hover:text-foreground transition-colors duration-300 font-inter relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-neon-violet to-neon-pink transition-all duration-300 group-hover:w-full"
                        style={{ background: 'var(--gradient-primary)' }}
                  />
                </a>
              ))}
              <Link to="/scan" className="btn-neon text-sm px-4 py-2 flex items-center gap-2">
                <QrCode size={18} />
                Scan
              </Link>
              <button className="btn-neon text-sm px-6 py-2">
                Join Movement
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="md:hidden glass-card p-2 rounded-lg"
            >
              {isOpen ? <X size={24} /> : <List size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-background/95 backdrop-blur-xl" />
          <div className="relative h-full flex flex-col justify-center items-center space-y-8">
            {menuItems.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-poppins glow-text hover:scale-110 transition-transform duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {item.label}
              </a>
            ))}
            <Link 
              to="/scan"
              className="btn-neon text-lg px-8 py-3 flex items-center gap-2"
              onClick={() => setIsOpen(false)}
            >
              <QrCode size={20} />
              Scan
            </Link>
            <button 
              className="btn-neon text-lg px-8 py-3"
              onClick={() => setIsOpen(false)}
            >
              Join Movement
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;
