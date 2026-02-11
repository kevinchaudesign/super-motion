import React, { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { supabase } from '../lib/supabaseClient';
import { Play, ArrowUpRight, Filter, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';
import KineticText from './KineticText';

gsap.registerPlugin(ScrollTrigger);

/**
 * ProjectGrid Component - Grille de projets avec animations FWA
 * 
 * Affiche une grille premium des réalisations cinématographiques.
 * Récupère les données depuis la table Supabase 'projects'.
 */
const ProjectGrid = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [hoveredProject, setHoveredProject] = useState(null);
  
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const triggersRef = useRef([]);

  // Fetch projects
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) {
          console.error("Erreur projets:", error);
          setError(error.message);
          return;
        }

        setProjects(data || []);
      } catch (err) {
        console.error("Erreur inattendue:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Animations GSAP
  useEffect(() => {
    if (loading || !gridRef.current) return;

    const cards = gridRef.current.querySelectorAll('.project-card');
    
    cards.forEach((card, index) => {
      const trigger = ScrollTrigger.create({
        trigger: card,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.fromTo(
            card,
            { 
              y: 60, 
              opacity: 0,
              scale: 0.95
            },
            { 
              y: 0, 
              opacity: 1,
              scale: 1,
              duration: 0.8, 
              delay: index * 0.1,
              ease: 'power3.out' 
            }
          );
        },
      });
      triggersRef.current.push(trigger);
    });

    return () => {
      triggersRef.current.forEach((t) => t.kill());
      triggersRef.current = [];
    };
  }, [loading, projects, selectedCategory]);

  // Extraire les catégories uniques
  const categories = ['all', ...new Set(projects.map(p => p.category).filter(Boolean))];
  
  // Filtrer les projets
  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(p => p.category === selectedCategory);

  if (loading) {
    return (
      <section id="work" className="bg-zinc-950 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="h-64 flex items-center justify-center text-zinc-500">
            <div className="flex flex-col items-center gap-4">
              <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
              <p className="text-sm font-medium tracking-wider uppercase">
                Chargement du portfolio...
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="work" className="bg-zinc-950 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="h-64 flex items-center justify-center">
            <div className="text-center space-y-4">
              <p className="text-red-400 font-medium">Erreur de chargement</p>
              <p className="text-zinc-500 text-sm">{error}</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section 
      ref={sectionRef}
      id="work" 
      className="relative py-32 px-6"
      aria-labelledby="work-title"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-orange-500/5 blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-12 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-[1px] bg-orange-500" />
              <span className="text-xs uppercase tracking-[0.3em] text-orange-500 font-bold">
                Sélection
              </span>
            </div>
            <h2 id="work-title" className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tighter">
              <KineticText animation="chars" stagger={0.02}>
                RÉALISATIONS
              </KineticText>
              <span className="block text-zinc-600">MARQUANTES</span>
            </h2>
          </div>
          
          <div className="flex items-center gap-6">
            {/* Category Filter */}
            {categories.length > 1 && (
              <div className="hidden md:flex items-center gap-2">
                <Filter className="w-4 h-4 text-zinc-500" />
                <div className="flex gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={cn(
                        "cursor-interactive px-3 py-1.5 text-xs uppercase tracking-wider font-medium transition-all duration-300 rounded",
                        selectedCategory === cat
                          ? "bg-orange-500 text-white"
                          : "bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800"
                      )}
                      aria-pressed={selectedCategory === cat}
                    >
                      {cat === 'all' ? 'Tous' : cat}
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            <div className="text-zinc-500 text-sm font-medium">
              ( {filteredProjects.length || '0'} ) Projets
            </div>
          </div>
        </div>

        {/* Mobile Filter */}
        {categories.length > 1 && (
          <div className="md:hidden mb-8">
            <div className="flex gap-2 overflow-x-auto pb-2 -mx-6 px-6">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "cursor-interactive px-4 py-2 text-xs uppercase tracking-wider font-medium transition-all whitespace-nowrap rounded",
                    selectedCategory === cat
                      ? "bg-orange-500 text-white"
                      : "bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800"
                  )}
                  aria-pressed={selectedCategory === cat}
                >
                  {cat === 'all' ? 'Tous' : cat}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="border border-zinc-800 border-dashed rounded-lg py-24 text-center">
            <Sparkles className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
            <p className="text-zinc-500 font-medium">
              Aucun projet disponible pour le moment
            </p>
          </div>
        ) : (
          <div 
            ref={gridRef}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {filteredProjects.map((project, index) => (
              <article
                key={project.id}
                className="project-card group relative bg-zinc-950 rounded-lg overflow-hidden cursor-view opacity-0"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                style={{ willChange: 'transform, opacity' }}
              >
                {/* Image / Thumbnail */}
                <div className="aspect-video relative overflow-hidden">
                  {project.thumbnail_url ? (
                    <img
                      src={project.thumbnail_url}
                      alt={project.title}
                      className="w-full h-full object-cover transition-all duration-700 
                                 group-hover:scale-110 group-hover:opacity-40"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 flex items-center justify-center">
                      <Play className="w-16 h-16 text-zinc-800" />
                    </div>
                  )}
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                  
                  {/* Film grain overlay */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                    }}
                  />
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between z-10">
                  {/* Top Row */}
                  <div className="flex justify-between items-start">
                    <span className="bg-white/10 backdrop-blur-md text-white text-[10px] font-bold 
                                     px-3 py-1.5 uppercase tracking-widest border border-white/20 rounded">
                      {project.category || 'Production'}
                    </span>
                    <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 
                                    flex items-center justify-center text-white opacity-0 scale-50
                                    group-hover:opacity-100 group-hover:scale-100
                                    transition-all duration-500 ease-out">
                      <Play size={20} fill="white" />
                    </div>
                  </div>

                  {/* Bottom Row */}
                  <div className="space-y-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-zinc-400 text-sm font-medium uppercase tracking-wider">
                      {project.client}
                    </h3>
                    <div className="flex items-center justify-between">
                      <p className="text-2xl md:text-3xl font-bold text-white tracking-tight 
                                    group-hover:text-orange-500 transition-colors duration-300">
                        {project.title}
                      </p>
                      <ArrowUpRight
                        className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 
                                   transition-all duration-300 transform translate-y-2 group-hover:translate-y-0" 
                      />
                    </div>
                    
                    {/* Description - appears on hover */}
                    {project.description && (
                      <p className="text-sm text-zinc-300 max-w-md opacity-0 group-hover:opacity-100 
                                    transition-all duration-500 delay-100 line-clamp-2">
                        {project.description}
                      </p>
                    )}
                  </div>
                </div>

                {/* Hover border effect */}
                <div className="absolute inset-0 border-2 border-orange-500/0 group-hover:border-orange-500/50
                                transition-all duration-500 rounded-lg pointer-events-none" />
                
                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-orange-500/0 
                                group-hover:border-orange-500/50 transition-all duration-500 rounded-tl-lg" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-orange-500/0 
                                group-hover:border-orange-500/50 transition-all duration-500 rounded-br-lg" />
              </article>
            ))}
          </div>
        )}

        {/* View All CTA */}
        {projects.length > 0 && (
          <div className="mt-16 text-center">
            <button className="cursor-interactive inline-flex items-center gap-3 px-8 py-4 bg-zinc-900 
                               text-white text-sm font-semibold uppercase tracking-wider rounded-lg
                               hover:bg-orange-500 transition-all duration-300 group border border-zinc-800 hover:border-orange-500">
              Voir tous les projets
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectGrid;
