import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Zap, Flame, Film, Brain, Video, MousePointer, Trophy, ArrowRight } from 'lucide-react';

/**
 * CategoriesOrbit - Section catégories en orbite
 * FWA Gold Standard : Présentation immersive des 8 disciplines
 */
const CategoriesOrbit = () => {
  const sectionRef = useRef(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);

  const categories = [
    { 
      id: 'motion', 
      name: 'Best Motion Design', 
      icon: Sparkles, 
      color: '#FF6B00',
      description: 'Excellence en design cinétique et animation graphique',
      prize: '25 000 €',
    },
    { 
      id: 'vfx', 
      name: 'Best VFX', 
      icon: Zap, 
      color: '#8B5CF6',
      description: 'Effets visuels et composition spectaculaires',
      prize: '25 000 €',
    },
    { 
      id: 'experimental', 
      name: 'Best Experimental', 
      icon: Flame, 
      color: '#EC4899',
      description: 'Créations avant-gardistes et conceptuelles',
      prize: '20 000 €',
    },
    { 
      id: 'brand', 
      name: 'Best Brand Film', 
      icon: Film, 
      color: '#10B981',
      description: 'Films de marque et publicités innovantes',
      prize: '20 000 €',
    },
    { 
      id: 'ai', 
      name: 'Best AI-Assisted', 
      icon: Brain, 
      color: '#06B6D4',
      description: 'Œuvres utilisant l\'IA comme outil créatif',
      prize: '15 000 €',
    },
    { 
      id: 'short', 
      name: 'Best Short Film', 
      icon: Video, 
      color: '#F59E0B',
      description: 'Courts-métrages narratifs exceptionnels',
      prize: '30 000 €',
    },
    { 
      id: 'interactive', 
      name: 'Best Interactive', 
      icon: MousePointer, 
      color: '#EF4444',
      description: 'Expériences interactives et immersives',
      prize: '20 000 €',
    },
    { 
      id: 'grandprix', 
      name: 'Grand Prix', 
      icon: Trophy, 
      color: '#FFD700',
      description: 'La meilleure œuvre de l\'année toutes catégories',
      prize: '100 000 €',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animation des titres
      gsap.from('.categories-title', {
        y: 80,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
      });

      // Animation des cartes avec stagger
      gsap.from('.category-card', {
        y: 100,
        opacity: 0,
        stagger: {
          each: 0.1,
          from: 'random',
        },
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.categories-grid',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="categories" 
      className="relative py-32 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="categories-title">
            <span className="inline-block px-4 py-2 rounded-full border border-zinc-800 text-zinc-500 text-sm uppercase tracking-wider mb-6">
              8 Disciplines
            </span>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter mb-4">
              CATÉGORIES
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              Du motion design traditionnel aux créations assistées par IA, 
              explorez les disciplines qui définissent l'excellence créative.
            </p>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="categories-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat, index) => {
            const Icon = cat.icon;
            const isHovered = hoveredIndex === index;
            const isOtherHovered = hoveredIndex !== null && hoveredIndex !== index;

            return (
              <div
                key={cat.id}
                className={`category-card group relative p-6 rounded-2xl border transition-all duration-500 cursor-pointer
                  ${isHovered 
                    ? 'border-orange-500 bg-orange-500/5 scale-105 z-10' 
                    : isOtherHovered 
                      ? 'border-zinc-900 opacity-50 scale-95' 
                      : 'border-zinc-800 bg-zinc-900/20 hover:border-zinc-700'}`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{
                  transitionDelay: isHovered ? '0ms' : `${index * 50}ms`,
                }}
              >
                {/* Icon */}
                <div 
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundColor: `${cat.color}20` }}
                >
                  <Icon className="w-7 h-7" style={{ color: cat.color }} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange-400 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-zinc-500 text-sm mb-4 line-clamp-2">
                  {cat.description}
                </p>

                {/* Prize */}
                <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
                  <span className="text-zinc-400 text-sm">Prix</span>
                  <span className="font-bold text-white">{cat.prize}</span>
                </div>

                {/* Hover arrow */}
                <div className={`absolute top-6 right-6 w-10 h-10 rounded-full border border-zinc-700 
                               flex items-center justify-center transition-all duration-300
                               ${isHovered ? 'bg-orange-500 border-orange-500 rotate-45' : 'opacity-0'}`}>
                  <ArrowRight className="w-5 h-5 text-white" />
                </div>

                {/* Glow effect on hover */}
                <div 
                  className={`absolute inset-0 rounded-2xl transition-opacity duration-500 pointer-events-none
                             ${isHovered ? 'opacity-100' : 'opacity-0'}`}
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${cat.color}20 0%, transparent 70%)`,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a 
            href="#submit"
            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black font-bold text-sm uppercase tracking-wider rounded-full hover:bg-orange-500 transition-colors duration-300 group"
            data-magnetic
          >
            Soumettre dans une catégorie
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default CategoriesOrbit;