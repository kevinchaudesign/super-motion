import React, { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { fetchProfiles } from '../lib/supabaseClient';
import { Users, Award, Film, Sparkles, Linkedin, Instagram } from 'lucide-react';
import { cn } from '../lib/utils';
import KineticText from './KineticText';

gsap.registerPlugin(ScrollTrigger);

/**
 * TeamSection Component - Section équipe avec animations FWA
 * 
 * Affiche une grille premium des talents de l'équipe.
 * Récupère les données depuis la table Supabase 'profiles'.
 */
const TeamSection = () => {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hoveredProfile, setHoveredProfile] = useState(null);
  
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const triggersRef = useRef([]);

  useEffect(() => {
    const loadProfiles = async () => {
      try {
        setLoading(true);
        const { data, error } = await fetchProfiles();
        
        if (error) {
          console.error('Erreur lors du chargement des profils:', error);
          setError(error.message);
          return;
        }

        setProfiles(data || []);
      } catch (err) {
        console.error('Erreur inattendue:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadProfiles();
  }, []);

  // Animations GSAP
  useEffect(() => {
    if (loading || !gridRef.current) return;

    const cards = gridRef.current.querySelectorAll('.team-card');
    const stats = sectionRef.current?.querySelectorAll('.stat-item');
    
    // Animation des cartes
    cards.forEach((card, index) => {
      const trigger = ScrollTrigger.create({
        trigger: card,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.fromTo(
            card,
            { 
              y: 80, 
              opacity: 0,
              rotateY: -15
            },
            { 
              y: 0, 
              opacity: 1,
              rotateY: 0,
              duration: 0.8, 
              delay: index * 0.1,
              ease: 'power3.out' 
            }
          );
        },
      });
      triggersRef.current.push(trigger);
    });

    // Animation des stats
    if (stats) {
      stats.forEach((stat, index) => {
        const trigger = ScrollTrigger.create({
          trigger: stat,
          start: 'top 90%',
          once: true,
          onEnter: () => {
            gsap.fromTo(
              stat,
              { y: 40, opacity: 0 },
              { 
                y: 0, 
                opacity: 1, 
                duration: 0.6, 
                delay: index * 0.1,
                ease: 'power2.out' 
              }
            );
          },
        });
        triggersRef.current.push(trigger);
      });
    }

    return () => {
      triggersRef.current.forEach((t) => t.kill());
      triggersRef.current = [];
    };
  }, [loading, profiles]);

  if (loading) {
    return (
      <section id="team" className="bg-[#09090b] py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center justify-center h-64 space-y-4">
            <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-zinc-500 text-sm font-medium tracking-wider uppercase">
              Chargement de l'équipe...
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="team" className="bg-[#09090b] py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center justify-center h-64 space-y-4">
            <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center">
              <Users className="w-6 h-6 text-red-500" />
            </div>
            <p className="text-red-400 text-sm font-medium">
              Une erreur est survenue lors du chargement de l'équipe
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section 
      ref={sectionRef}
      id="team" 
      className="relative py-32 px-6 overflow-hidden"
      aria-labelledby="team-title"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-orange-500/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-16 gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-[1px] bg-orange-500" />
              <span className="text-xs uppercase tracking-[0.3em] text-orange-500 font-bold">
                L'Équipe
              </span>
            </div>
            <h2 id="team-title" className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tighter leading-none">
              <KineticText animation="chars" stagger={0.02}>
                TALENTS
              </KineticText>
              <span className="block text-zinc-600">PREMIUM</span>
            </h2>
            <p className="text-zinc-400 max-w-md text-base leading-relaxed">
              Des visionnaires passionnés, artisans de l'image et conteurs visuels. 
              Notre équipe allie expertise technique et sensibilité artistique.
            </p>
          </div>

          <div className="flex items-center gap-6 text-zinc-500 text-sm">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-orange-500" />
              <span className="font-medium">15+ Ans d'expérience</span>
            </div>
            <div className="flex items-center gap-2">
              <Film className="w-4 h-4 text-orange-500" />
              <span className="font-medium">200+ Productions</span>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {[
            { label: 'Membres', value: profiles.length || '8', suffix: '+' },
            { label: 'Expertises', value: '12', suffix: '' },
            { label: 'Prix Gagnés', value: '24', suffix: '' },
            { label: 'Satisfaction', value: '100', suffix: '%' },
          ].map((stat, index) => (
            <div 
              key={stat.label}
              className="stat-item bg-zinc-950/50 backdrop-blur-sm border border-zinc-800 rounded-lg p-6 md:p-8 text-center group hover:border-orange-500/30 transition-all duration-300 opacity-0"
            >
              <div className="text-3xl md:text-4xl font-black text-white mb-2 group-hover:text-orange-500 transition-colors duration-300">
                {stat.value}{stat.suffix}
              </div>
              <div className="text-xs uppercase tracking-widest text-zinc-500 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Team Grid */}
        {profiles.length === 0 ? (
          <div className="text-center py-16 border border-zinc-800 border-dashed rounded-lg">
            <Sparkles className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
            <p className="text-zinc-500 font-medium">
              L'équipe sera bientôt présentée
            </p>
          </div>
        ) : (
          <div 
            ref={gridRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            style={{ perspective: '1000px' }}
          >
            {profiles.map((profile, index) => (
              <article
                key={profile.id || index}
                className="team-card group relative bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden opacity-0"
                style={{ 
                  transformStyle: 'preserve-3d',
                }}
                onMouseEnter={() => setHoveredProfile(profile.id || index)}
                onMouseLeave={() => setHoveredProfile(null)}
              >
                {/* Image Container */}
                <div className="aspect-[4/5] relative overflow-hidden">
                  {profile.avatar_url ? (
                    <img
                      src={profile.avatar_url}
                      alt={profile.full_name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 
                                 scale-100 group-hover:scale-105 transition-all duration-700"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 flex items-center justify-center">
                      <Users className="w-16 h-16 text-zinc-700" />
                    </div>
                  )}
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                  
                  {/* Social Links - Appear on hover */}
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                    <a 
                      href="#" 
                      className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-orange-500 transition-colors"
                      aria-label={`LinkedIn de ${profile.full_name}`}
                    >
                      <Linkedin className="w-4 h-4 text-white" />
                    </a>
                    <a 
                      href="#" 
                      className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-orange-500 transition-colors"
                      aria-label={`Instagram de ${profile.full_name}`}
                    >
                      <Instagram className="w-4 h-4 text-white" />
                    </a>
                  </div>

                  {/* Hover Accent Line */}
                  <div className="absolute bottom-0 left-0 w-0 h-1 bg-orange-500 
                                  group-hover:w-full transition-all duration-500" />
                </div>

                {/* Content */}
                <div className="p-6 space-y-2">
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-tight 
                                   group-hover:text-orange-500 transition-colors duration-300">
                      {profile.full_name}
                    </h3>
                    {profile.role && (
                      <p className="text-xs uppercase tracking-widest text-zinc-500 font-medium mt-1">
                        {profile.role}
                      </p>
                    )}
                  </div>
                  
                  {profile.bio && (
                    <p className="text-sm text-zinc-400 leading-relaxed line-clamp-2">
                      {profile.bio}
                    </p>
                  )}
                </div>

                {/* Decorative corners */}
                <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-orange-500/0 
                                group-hover:border-orange-500/50 transition-all duration-500 rounded-tl-xl" />
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-orange-500/0 
                                group-hover:border-orange-500/50 transition-all duration-500 rounded-br-xl" />
              </article>
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-zinc-500 text-sm mb-6">
            Vous souhaitez rejoindre l'aventure ?
          </p>
          <button className="cursor-interactive inline-flex items-center gap-3 px-8 py-4 bg-transparent border border-zinc-700 rounded-lg
                             text-white text-sm font-semibold uppercase tracking-wider
                             hover:border-orange-500 hover:text-orange-500 transition-all duration-300 group">
            Nous Contacter
            <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
