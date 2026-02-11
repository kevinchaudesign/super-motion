import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Globe, Users, Trophy } from 'lucide-react';

/**
 * StatsTicker - Barre de statistiques animée
 * FWA Gold Standard : Compteurs animés au scroll
 */
const StatsTicker = () => {
  const sectionRef = useRef(null);
  const statsRef = useRef([
    { icon: Award, value: 2847, suffix: '', label: 'Submissions', color: 'text-orange-500' },
    { icon: Globe, value: 94, suffix: '', label: 'Pays', color: 'text-blue-500' },
    { icon: Trophy, value: 255, suffix: 'K', label: '€ en Prix', color: 'text-yellow-500' },
    { icon: Users, value: 24, suffix: '', label: 'Jurés Experts', color: 'text-purple-500' },
  ]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animation des statistiques
      statsRef.current.forEach((stat, index) => {
        const el = document.querySelector(`.stat-value-${index}`);
        if (el) {
          gsap.fromTo(el, 
            { innerText: 0 },
            {
              innerText: stat.value,
              duration: 2,
              ease: 'power2.out',
              snap: { innerText: 1 },
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 80%',
                once: true,
              },
              onUpdate: function() {
                el.innerText = Math.floor(this.targets()[0].innerText).toLocaleString() + stat.suffix;
              }
            }
          );
        }
      });

      // Stagger animation des cartes
      gsap.from('.stat-card', {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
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
      id="stats" 
      className="relative py-20 border-y border-zinc-900 bg-black overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" 
             style={{
               backgroundImage: `repeating-linear-gradient(
                 90deg,
                 transparent,
                 transparent 50px,
                 rgba(255,255,255,0.1) 50px,
                 rgba(255,255,255,0.1) 51px
               )`,
             }} 
        />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {statsRef.current.map((stat, index) => (
            <div 
              key={index}
              className="stat-card group text-center md:text-left p-6 rounded-lg border border-zinc-900 hover:border-zinc-800 transition-colors"
            >
              <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                <div className={`w-10 h-10 rounded-lg bg-zinc-900 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
              </div>
              <div className={`stat-value-${index} text-4xl md:text-5xl font-black text-white mb-2`}>
                0
              </div>
              <div className="text-zinc-500 text-sm uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Animated line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />
    </section>
  );
};

export default StatsTicker;