import React, { useState, useRef, useEffect, useMemo } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Film, Cpu } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import KineticText from './KineticText';

gsap.registerPlugin(ScrollTrigger);

const HybridLab = () => {
  const [sliderValue, setSliderValue] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const sectionRef = useRef(null);
  const sliderRef = useRef(null);
  const containerRef = useRef(null);
  const triggersRef = useRef([]);
  const { t, lang } = useLanguage();

  const features = useMemo(() => [
    {
      icon: Film,
      title: t('lab.features.filming.title'),
      description: t('lab.features.filming.desc'),
    },
    {
      icon: Cpu,
      title: t('lab.features.ai.title'),
      description: t('lab.features.ai.desc'),
    },
    {
      icon: Sparkles,
      title: t('lab.features.postprod.title'),
      description: t('lab.features.postprod.desc'),
    },
  ], [t, lang]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 70%',
      once: true,
      onEnter: () => {
        gsap.fromTo(
          section.querySelectorAll('.lab-element'),
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
        );
      },
    });

    triggersRef.current.push(trigger);

    return () => {
      triggersRef.current.forEach((t) => t.kill());
      triggersRef.current = [];
    };
  }, []);

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e) => {
    if (!isDragging || !containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderValue(percentage);
  };

  const handleTouchMove = (e) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderValue(percentage);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging]);

  return (
    <section
      ref={sectionRef}
      id="hybrid-lab"
      className="relative py-32 px-6 overflow-hidden"
      aria-labelledby="hybrid-lab-title"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-orange-500/5 blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="lab-element text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-900/50 border border-zinc-800 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-orange-500" />
            <span className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-medium">
              {t('lab.badge')}
            </span>
          </div>
          
          <h2 id="hybrid-lab-title" className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-6">
            <span className="text-white">{t('lab.titleFrom')}</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-400">
              <KineticText animation="chars" stagger={0.02}>
                {t('lab.titleHuman')}
              </KineticText>
            </span>
            <span className="text-white">{t('lab.titleTo')}</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-500">
              <KineticText animation="chars" stagger={0.02}>
                {t('lab.titleAI')}
              </KineticText>
            </span>
          </h2>
          
          <p className="max-w-2xl mx-auto text-zinc-400 text-lg">
            {t('lab.description')}
          </p>
        </div>

        <div className="lab-element relative max-w-5xl mx-auto">
          <div
            ref={containerRef}
            className="relative aspect-video rounded-lg overflow-hidden cursor-drag border border-zinc-800"
            onMouseDown={handleMouseDown}
            onTouchMove={handleTouchMove}
            onTouchStart={handleMouseDown}
            onTouchEnd={handleMouseUp}
            role="slider"
            aria-label={t('lab.description')}
            aria-valuenow={sliderValue}
            aria-valuemin={0}
            aria-valuemax={100}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') setSliderValue(Math.max(0, sliderValue - 5));
              if (e.key === 'ArrowRight') setSliderValue(Math.min(100, sliderValue + 5));
            }}
          >
            <div className="absolute inset-0">
              <div className="w-full h-full bg-gradient-to-br from-zinc-800 via-zinc-900 to-zinc-800 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-orange-500/30 to-purple-500/30 blur-xl" />
                    <p className="text-2xl font-bold text-white">{t('lab.aiVersion')}</p>
                    <p className="text-sm text-zinc-400">{t('lab.aiGeneration')}</p>
                  </div>
                </div>
                <div 
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                  }}
                />
              </div>
            </div>

            <div 
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderValue}% 0 0)` }}
            >
              <div className="w-full h-full bg-gradient-to-br from-zinc-700 via-zinc-800 to-zinc-900 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Film className="w-24 h-24 mx-auto mb-4 text-zinc-600" />
                    <p className="text-2xl font-bold text-white">{t('lab.realFilming')}</p>
                    <p className="text-sm text-zinc-400">{t('lab.originalFilm')}</p>
                  </div>
                </div>
                <div 
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                  }}
                />
              </div>
            </div>

            <div
              className="absolute top-0 bottom-0 w-1 bg-orange-500 z-10"
              style={{ left: `${sliderValue}%`, transform: 'translateX(-50%)' }}
            >
              <div 
                ref={sliderRef}
                className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center transition-transform duration-150 ${
                  isDragging ? 'scale-110' : 'scale-100'
                }`}
              >
                <div className="flex gap-1">
                  <div className="w-0.5 h-4 bg-white/50" />
                  <div className="w-0.5 h-4 bg-white/50" />
                </div>
              </div>
            </div>

            <div 
              className="absolute bottom-4 left-4 px-3 py-1.5 bg-black/50 backdrop-blur-sm rounded text-xs font-medium text-white"
              style={{ opacity: sliderValue > 20 ? 1 : 0, transition: 'opacity 0.3s' }}
            >
              <Film className="w-3 h-3 inline-block mr-1" />
              {t('lab.original')}
            </div>
            <div 
              className="absolute bottom-4 right-4 px-3 py-1.5 bg-orange-500/80 backdrop-blur-sm rounded text-xs font-medium text-white"
              style={{ opacity: sliderValue < 80 ? 1 : 0, transition: 'opacity 0.3s' }}
            >
              <Cpu className="w-3 h-3 inline-block mr-1" />
              {t('lab.augmented')}
            </div>
          </div>

          <p className="text-center text-zinc-500 text-sm mt-4">
            {t('lab.instructions')}
          </p>
        </div>

        <div className="lab-element grid md:grid-cols-3 gap-6 mt-16 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-6 bg-zinc-900/30 border border-zinc-800 rounded-lg hover:border-orange-500/30 transition-all duration-300 hover:bg-zinc-900/50"
            >
              <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center mb-4 group-hover:bg-orange-500/20 transition-colors">
                <feature.icon className="w-6 h-6 text-orange-500" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HybridLab;
