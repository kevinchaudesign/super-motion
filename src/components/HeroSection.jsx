import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play, ArrowRight } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import KineticText from './KineticText';

const HeroSection = ({ mousePosition }) => {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start']
  });
  
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const x = (mousePosition.x - 0.5) * 30;
    const yPos = (mousePosition.y - 0.5) * 30;

    video.style.transform = `translate(${-x}px, ${-yPos}px) scale(1.1)`;
  }, [mousePosition]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 60, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  return (
    <header
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      role="banner"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div
          ref={videoRef}
          className="absolute inset-[-10%] w-[120%] h-[120%] transition-transform duration-1000 ease-out"
        >
          <div className="w-full h-full bg-gradient-to-br from-zinc-950 via-zinc-900 to-black relative">
            <div 
              className="absolute inset-0 opacity-30 mix-blend-overlay"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div 
                className="w-[50vw] h-[50vw] rounded-full bg-orange-600/5 blur-[150px]"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <motion.div
        className="relative z-10 max-w-[1800px] mx-auto px-6 text-center"
        style={{ opacity, y }}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-10"
        >
          <motion.div variants={itemVariants} className="flex justify-center">
            <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-zinc-900/50 backdrop-blur-md border border-zinc-800">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full bg-orange-600 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 bg-orange-600"></span>
              </span>
              <span className="text-xs uppercase tracking-[0.3em] text-zinc-400 font-medium">
                {t('hero.badge')}
              </span>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-2">
            <h1 className="text-[15vw] md:text-[12vw] lg:text-[10vw] font-black tracking-tighter leading-[0.85]">
              <span className="block text-white overflow-hidden">SUPER</span>
              <span className="block text-orange-600">MOTION<span className="text-white">.</span></span>
            </h1>
          </motion.div>

          <motion.div variants={itemVariants} className="max-w-3xl mx-auto">
            <p className="text-lg md:text-xl lg:text-2xl text-zinc-400 leading-relaxed font-light">
              <KineticText animation="words" stagger={0.05} delay={0.8}>
                {t('hero.tagline')}
              </KineticText>
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <motion.button 
              className="group relative px-10 py-5 bg-orange-600 text-white text-sm font-bold uppercase tracking-[0.2em] overflow-hidden"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10 flex items-center gap-3">
                {t('hero.ctaPrimary')}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
              <motion.div 
                className="absolute inset-0 bg-white"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
              <span className="absolute inset-0 flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="flex items-center gap-3">{t('hero.ctaPrimary')}<ArrowRight className="w-4 h-4" /></span>
              </span>
            </motion.button>
            
            <motion.button 
              className="group flex items-center gap-3 px-10 py-5 bg-transparent border border-zinc-700 text-white text-sm font-bold uppercase tracking-[0.2em] hover:border-orange-600 hover:text-orange-600 transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Play className="w-4 h-4" fill="currentColor" />
              {t('hero.ctaSecondary')}
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div 
          className="grid grid-cols-3 gap-8 max-w-4xl mx-auto mt-24 pt-12 border-t border-zinc-800/50"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          {[
            { value: '200', label: t('hero.stats.productions'), suffix: '+' },
            { value: '50', label: t('hero.stats.brands'), suffix: '+' },
            { value: '15', label: t('hero.stats.years'), suffix: '' },
          ].map((stat, index) => (
            <motion.div 
              key={stat.label} 
              className="text-center group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 + index * 0.1 }}
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-2 group-hover:text-orange-600 transition-colors duration-300">
                {stat.value}<span className="text-orange-600">{stat.suffix}</span>
              </div>
              <div className="text-xs uppercase tracking-[0.3em] text-zinc-600 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-600 font-medium">{t('hero.scroll')}</span>
        <div className="w-[1px] h-16 bg-zinc-800 overflow-hidden">
          <motion.div 
            className="w-full h-full bg-orange-600"
            animate={{ y: ['-100%', '100%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>

      <div className="absolute top-8 left-8 w-20 h-20 border-l-2 border-t-2 border-zinc-800/50" />
      <div className="absolute top-8 right-8 w-20 h-20 border-r-2 border-t-2 border-zinc-800/50" />
      <div className="absolute bottom-8 left-8 w-20 h-20 border-l-2 border-b-2 border-zinc-800/50" />
      <div className="absolute bottom-8 right-8 w-20 h-20 border-r-2 border-b-2 border-zinc-800/50" />

    </header>
  );
};

export default HeroSection;
