import React, { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { Menu, X, Play, ArrowRight } from 'lucide-react';

/**
 * Navigation - Navigation premium avec effets de blur et transitions
 * FWA Standard: Navigation fluide avec micro-interactions
 */
const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Détection du scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Observer les sections pour la navigation active
  useEffect(() => {
    const sections = ['work', 'hybrid-lab', 'showreel', 'team', 'contact'];
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // Smooth scroll vers une section
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const navItems = [
    { id: 'work', label: 'Réalisations' },
    { id: 'hybrid-lab', label: 'Le Lab' },
    { id: 'showreel', label: 'Showreel' },
    { id: 'team', label: 'Équipe' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#09090b]/90 backdrop-blur-xl border-b border-zinc-800/50'
            : 'bg-transparent'
        }`}
        role="navigation"
        aria-label="Navigation principale"
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a 
              href="#" 
              className="flex items-center gap-2 group cursor-interactive"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <div className="w-8 h-8 bg-orange-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Play className="w-4 h-4 text-white fill-white" />
              </div>
              <span className="font-black text-xl tracking-tight">
                SUPER<span className="text-orange-500">MOTION</span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`cursor-interactive relative px-4 py-2 text-sm font-medium transition-colors duration-300 group ${
                    activeSection === item.id
                      ? 'text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                  aria-current={activeSection === item.id ? 'page' : undefined}
                >
                  {item.label}
                  {/* Indicateur actif */}
                  <span
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-orange-500 transition-all duration-300 ${
                      activeSection === item.id ? 'w-4' : 'w-0 group-hover:w-4'
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* CTA Desktop */}
            <button className="hidden md:flex cursor-interactive items-center gap-2 px-5 py-2.5 bg-orange-500 text-white text-xs font-bold uppercase tracking-wider hover:bg-orange-600 transition-all duration-300 group overflow-hidden relative">
              <span className="relative z-10 flex items-center gap-2">
                Démarrer un Projet
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden cursor-interactive p-2 text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-[#09090b]/95 backdrop-blur-xl"
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Menu Content */}
        <div className="relative h-full flex flex-col items-center justify-center p-8">
          <nav className="space-y-6 text-center">
            {navItems.map((item, index) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`block text-3xl font-black tracking-tight transition-all duration-300 ${
                  activeSection === item.id
                    ? 'text-orange-500'
                    : 'text-white hover:text-orange-500'
                }`}
                style={{
                  transitionDelay: isMobileMenuOpen ? `${index * 50}ms` : '0ms',
                  opacity: isMobileMenuOpen ? 1 : 0,
                  transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(20px)',
                }}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* CTA Mobile */}
          <button
            className="mt-12 flex items-center gap-3 px-8 py-4 bg-orange-500 text-white font-bold uppercase tracking-wider"
            style={{
              transitionDelay: isMobileMenuOpen ? '250ms' : '0ms',
              opacity: isMobileMenuOpen ? 1 : 0,
              transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(20px)',
            }}
          >
            Démarrer un Projet
            <ArrowRight className="w-5 h-5" />
          </button>

          {/* Info */}
          <div 
            className="absolute bottom-8 text-center"
            style={{
              transitionDelay: isMobileMenuOpen ? '300ms' : '0ms',
              opacity: isMobileMenuOpen ? 1 : 0,
            }}
          >
            <p className="text-zinc-500 text-sm">Paris, France</p>
            <p className="text-zinc-600 text-xs mt-1">Production Augmentée</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;
