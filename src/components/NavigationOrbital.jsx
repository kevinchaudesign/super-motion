import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

const NavigationOrbital = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const { t, lang } = useLanguage();

  const navItems = useMemo(() => [
    { id: 'hero', label: t('nav.home'), subtitle: t('nav.homeSubtitle') },
    { id: 'work', label: t('nav.work'), subtitle: t('nav.workSubtitle') },
    { id: 'talents', label: t('nav.team'), subtitle: t('nav.teamSubtitle') },
    { id: 'hybrid-lab', label: t('nav.lab'), subtitle: t('nav.labSubtitle') },
    { id: 'contact', label: t('nav.contact'), subtitle: t('nav.contactSubtitle') },
  ], [t, lang]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }, [isOpen]);

  const scrollToSection = (id) => {
    setIsOpen(false);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  };

  return (
    <>
      <motion.header 
        className={scrolled 
          ? 'fixed top-0 left-0 right-0 z-50 py-4 bg-black/80 backdrop-blur-md transition-all duration-500'
          : 'fixed top-0 left-0 right-0 z-50 py-6 bg-transparent transition-all duration-500'
        }
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="max-w-[1800px] mx-auto px-6 flex items-center justify-between">
          <a 
            href="#hero" 
            onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}
            className="relative z-50 group"
          >
            <div className="flex items-baseline">
              <span className="text-xl md:text-2xl font-black tracking-tighter text-white group-hover:text-orange-600 transition-colors duration-300">
                SUPER
              </span>
              <span className="text-xl md:text-2xl font-black tracking-tighter text-orange-600">
                MOTION
              </span>
              <span className="text-orange-600 text-2xl md:text-3xl font-light ml-0.5">.</span>
            </div>
            <motion.div 
              className="h-[2px] bg-orange-600 origin-left"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.3 }}
            />
          </a>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-4">
              <LanguageSwitcher variant="minimal" />
              <div className="flex items-center gap-2 text-zinc-600">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                <span className="text-xs uppercase tracking-[0.2em] font-medium">Live</span>
              </div>
            </div>

            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className="relative z-50 w-12 h-12 flex items-center justify-center border border-zinc-800 bg-black/50 backdrop-blur-sm hover:border-orange-600 hover:bg-orange-600/10 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-5 h-5 text-white" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-5 h-5 text-white" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="fixed inset-0 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="absolute inset-0 bg-black/98 backdrop-blur-xl" />
            
            <div 
              className="absolute inset-0 opacity-20"
              style={{
                background: 'radial-gradient(circle at 80% 20%, rgba(255,107,0,0.15) 0%, transparent 50%)',
              }}
            />

            <div className="absolute inset-0 opacity-5">
              <div 
                className="w-full h-full" 
                style={{
                  backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                  backgroundSize: '80px 80px',
                }} 
              />
            </div>

            <div className="relative h-full flex flex-col lg:flex-row">
              <div className="flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-24 pt-24 lg:pt-0">
                <nav className="space-y-1">
                  {navItems.map((item, index) => (
                    <motion.a
                      key={item.id}
                      href={`#${item.id}`}
                      initial={{ y: 100, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3 + index * 0.08, duration: 0.6 }}
                      onClick={(e) => { e.preventDefault(); scrollToSection(item.id); }}
                      onMouseEnter={() => setActiveIndex(index)}
                      className="block group"
                    >
                      <div className="flex items-baseline gap-6 py-5 border-b border-zinc-900 hover:border-orange-600/30 transition-colors duration-300">
                        <span className="text-zinc-700 text-sm font-mono w-8">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        
                        <div className="flex-1">
                          <span className={activeIndex === index 
                            ? 'text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter transition-all duration-300 block leading-none text-white' 
                            : 'text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter transition-all duration-300 block leading-none text-zinc-700 group-hover:text-zinc-400'
                          }>
                            {item.label}
                          </span>
                        </div>

                        <div className={activeIndex === index 
                          ? 'w-12 h-12 border border-orange-600 bg-orange-600/10 flex items-center justify-center transition-all duration-300'
                          : 'w-12 h-12 border border-zinc-800 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300'
                        }>
                          <ArrowUpRight className="w-5 h-5 text-orange-600" />
                        </div>
                      </div>
                      
                      <span className={activeIndex === index 
                        ? 'text-xs uppercase tracking-[0.3em] ml-14 block mt-1 transition-colors duration-300 text-orange-600'
                        : 'text-xs uppercase tracking-[0.3em] ml-14 block mt-1 transition-colors duration-300 text-zinc-800'
                      }>
                        {item.subtitle}
                      </span>
                    </motion.a>
                  ))}
                </nav>
              </div>

              <div className="hidden lg:flex w-2/5 items-center justify-center p-12 border-l border-zinc-900">
                <motion.div 
                  className="relative w-full aspect-[4/5] overflow-hidden border border-zinc-800"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  <div className="absolute inset-0 bg-zinc-950">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.span 
                        className="text-[20vw] font-black text-zinc-900 leading-none"
                        key={activeIndex}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4 }}
                      >
                        {String(activeIndex + 1).padStart(2, '0')}
                      </motion.span>
                    </div>
                    
                    <motion.div 
                      className="absolute bottom-0 left-0 h-1 bg-orange-600"
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ delay: 0.6, duration: 0.8 }}
                    />
                    
                    <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-orange-600/30" />
                    <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-orange-600/30" />
                  </div>
                </motion.div>
              </div>
            </div>

            <motion.div 
              className="absolute bottom-8 left-8 right-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.4 }}
            >
              <div>
                <span className="text-orange-600 font-bold">Super Motion</span>
                <span className="text-zinc-700 mx-2">/</span>
                <span className="text-zinc-600 text-sm">Production Audiovisuelle Augmentee</span>
              </div>
              
              <div className="flex gap-6">
                {['Instagram', 'Vimeo', 'LinkedIn'].map((social, i) => (
                  <motion.a 
                    key={social}
                    href="#"
                    className="text-zinc-600 hover:text-white text-sm transition-colors duration-300 uppercase tracking-wider"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + i * 0.1 }}
                    whileHover={{ y: -2 }}
                  >
                    {social}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavigationOrbital;
