import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Eye, Heart, Play, ArrowUpRight, Filter } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

/**
 * SubmissionGallery - Galerie des œuvres soumises
 * FWA Gold Standard : Grille immersive avec effets de hover avancés
 */
const SubmissionGallery = () => {
  const sectionRef = useRef(null);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');
  const [hoveredId, setHoveredId] = useState(null);

  const filters = [
    { id: 'all', label: 'Tous' },
    { id: 'featured', label: 'Featured' },
    { id: 'motion', label: 'Motion' },
    { id: 'vfx', label: 'VFX' },
    { id: 'experimental', label: 'Expérimental' },
  ];

  // Données de démonstration
  const demoSubmissions = [
    {
      id: '1',
      title: 'Ethereal Flow',
      creator_name: 'Studio Nexus',
      category: 'Motion Design',
      thumbnail_url: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=800&q=80',
      view_count: 1247,
      vote_count: 89,
      is_featured: true,
    },
    {
      id: '2',
      title: 'Digital Genesis',
      creator_name: 'Alex Chen',
      category: 'VFX',
      thumbnail_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
      view_count: 892,
      vote_count: 67,
      is_featured: true,
    },
    {
      id: '3',
      title: 'Neural Landscapes',
      creator_name: 'Pixel Dreams',
      category: 'AI-Assisted',
      thumbnail_url: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800&q=80',
      view_count: 2156,
      vote_count: 156,
      is_featured: true,
    },
    {
      id: '4',
      title: 'Kinetic Chaos',
      creator_name: 'Motion Lab',
      category: 'Experimental',
      thumbnail_url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80',
      view_count: 543,
      vote_count: 34,
      is_featured: false,
    },
    {
      id: '5',
      title: 'Brand Evolution',
      creator_name: 'Creative Studio',
      category: 'Brand Film',
      thumbnail_url: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=800&q=80',
      view_count: 987,
      vote_count: 78,
      is_featured: true,
    },
    {
      id: '6',
      title: 'Interactive Minds',
      creator_name: 'Future Vision',
      category: 'Interactive',
      thumbnail_url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80',
      view_count: 1567,
      vote_count: 123,
      is_featured: false,
    },
  ];

  useEffect(() => {
    // Simuler le fetch depuis Supabase
    const fetchSubmissions = async () => {
      setLoading(true);
      // En production: const { data } = await supabase.from('submissions').select('*').eq('submission_status', 'approved');
      await new Promise(r => setTimeout(r, 800));
      setSubmissions(demoSubmissions);
      setLoading(false);
    };

    fetchSubmissions();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gallery-title', {
        y: 80,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
      });

      gsap.from('.gallery-item', {
        y: 100,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.gallery-grid',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [submissions]);

  const filteredSubmissions = activeFilter === 'all' 
    ? submissions 
    : activeFilter === 'featured' 
      ? submissions.filter(s => s.is_featured)
      : submissions.filter(s => s.category.toLowerCase().includes(activeFilter));

  return (
    <section 
      ref={sectionRef}
      id="gallery" 
      className="relative py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div className="gallery-title">
            <span className="inline-block px-4 py-2 rounded-full border border-zinc-800 text-zinc-500 text-sm uppercase tracking-wider mb-6">
              Gallery
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-4">
              ŒUVRES SOUMISES
            </h2>
            <p className="text-zinc-400 max-w-xl">
              Découvrez les créations exceptionnelles de notre communauté mondiale.
            </p>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2 mt-6 md:mt-0 overflow-x-auto pb-2 md:pb-0">
            <Filter className="w-4 h-4 text-zinc-500 mr-2 flex-shrink-0" />
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap
                  ${activeFilter === filter.id 
                    ? 'bg-orange-500 text-black' 
                    : 'bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800'}`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        {loading ? (
          <div className="h-96 flex items-center justify-center">
            <div className="w-12 h-12 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="gallery-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSubmissions.map((submission, index) => (
              <article
                key={submission.id}
                className="gallery-item group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer"
                onMouseEnter={() => setHoveredId(submission.id)}
                onMouseLeave={() => setHoveredId(null)}
                data-magnetic
                data-cursor-text="View"
              >
                {/* Thumbnail */}
                <img
                  src={submission.thumbnail_url}
                  alt={submission.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

                {/* Featured badge */}
                {submission.is_featured && (
                  <div className="absolute top-4 left-4 px-3 py-1 bg-orange-500 text-black text-xs font-bold uppercase rounded-full">
                    Featured
                  </div>
                )}

                {/* Play button on hover */}
                <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500
                  ${hoveredId === submission.id ? 'opacity-100' : 'opacity-0'}`}>
                  <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm border border-white/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 text-white fill-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-orange-400 text-xs font-medium uppercase tracking-wider mb-2 block">
                    {submission.category}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-orange-400 transition-colors">
                    {submission.title}
                  </h3>
                  <p className="text-zinc-400 text-sm mb-4">
                    by {submission.creator_name}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    <span className="flex items-center gap-1 text-zinc-300 text-sm">
                      <Eye className="w-4 h-4" />
                      {submission.view_count.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1 text-zinc-300 text-sm">
                      <Heart className="w-4 h-4" />
                      {submission.vote_count.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Corner arrow */}
                <div className={`absolute top-4 right-4 w-10 h-10 rounded-full border border-white/30 
                               flex items-center justify-center transition-all duration-300
                               ${hoveredId === submission.id ? 'bg-white text-black rotate-45' : 'opacity-0'}`}>
                  <ArrowUpRight className="w-5 h-5" />
                </div>

                {/* Border effect */}
                <div className={`absolute inset-0 border-2 rounded-xl transition-colors duration-300 pointer-events-none
                  ${hoveredId === submission.id ? 'border-orange-500' : 'border-transparent'}`} />
              </article>
            ))}
          </div>
        )}

        {/* View All CTA */}
        <div className="mt-12 text-center">
          <button 
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors group"
            data-magnetic
          >
            <span className="text-sm uppercase tracking-wider">Voir toutes les œuvres</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default SubmissionGallery;