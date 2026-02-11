import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Linkedin, Twitter } from 'lucide-react';

/**
 * JurySection - Section jury professionnel
 * FWA Gold Standard : Presentation premium des membres du jury
 */
const JurySection = () => {
  const sectionRef = useRef(null);

  const juryMembers = [
    {
      name: 'Sarah Chen',
      role: 'Creative Director',
      company: 'Framestore',
      bio: 'Pionniere des effets visuels, primee aux Oscars pour son travail sur Dune.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    },
    {
      name: 'Marcus Johnson',
      role: 'Executive Producer',
      company: 'Buck',
      bio: '20 ans d experience en production motion design pour les plus grandes marques.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    },
    {
      name: 'Yuki Tanaka',
      role: 'Art Director',
      company: 'Pentagram',
      bio: 'Expert en direction artistique et experiences visuelles immersives.',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80',
    },
    {
      name: 'Elena Rodriguez',
      role: 'AI Creative Lead',
      company: 'Google Creative Lab',
      bio: 'Pionniere de l IA generative appliquee a la creation visuelle.',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
    },
    {
      name: 'David Kim',
      role: 'Founder',
      company: 'SuperUber',
      bio: 'Visionnaire des installations interactives et experiences physiques.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.jury-title', {
        y: 80,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
      });

      gsap.from('.jury-card', {
        y: 100,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.jury-grid',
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
      id="jury" 
      className="relative py-32 overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-[150px] -translate-y-1/2" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <div className="jury-title">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-800 text-zinc-500 text-sm uppercase tracking-wider mb-6">
              <Award className="w-4 h-4" />
              Expertise Internationale
            </span>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter mb-4">
              LE JURY
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              Des leaders de l industrie creatives reunis pour reconnaitre l excellence.
            </p>
          </div>
        </div>

        <div className="jury-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {juryMembers.map((member, index) => (
            <article
              key={member.name}
              className="jury-card group relative p-6 rounded-2xl border border-zinc-800 bg-zinc-900/20 
                       hover:border-orange-500/50 transition-all duration-500"
              data-magnetic
            >
              <div className="flex items-start gap-4">
                <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-orange-400 transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-orange-500 text-sm font-medium mb-1">
                    {member.role}
                  </p>
                  <p className="text-zinc-500 text-sm mb-3">
                    {member.company}
                  </p>
                </div>
              </div>

              <p className="text-zinc-400 text-sm mt-4 leading-relaxed">
                {member.bio}
              </p>

              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-zinc-800">
                <a href="#" className="w-8 h-8 rounded-full border border-zinc-700 flex items-center justify-center
                                        hover:border-orange-500 hover:text-orange-500 transition-colors">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="#" className="w-8 h-8 rounded-full border border-zinc-700 flex items-center justify-center
                                        hover:border-orange-500 hover:text-orange-500 transition-colors">
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>

              <div className="absolute top-4 right-4 text-zinc-700 font-black text-4xl opacity-20">
                {String(index + 1).padStart(2, '0')}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JurySection;