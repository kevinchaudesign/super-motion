import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import { useSupabase } from '../lib/SupabaseContext';

const ProjectShowcase = () => {
  const { projects, loading } = useSupabase();
  const { t, lang } = useLanguage();
  const [filter, setFilter] = useState('all');
  const [selectedVideo, setSelectedVideo] = useState(null);

  const categories = useMemo(() => [
    { id: 'all', label: t('projects.all') },
    { id: 'commercial', label: 'Commercial' },
    { id: 'music', label: 'Music Video' },
    { id: 'film', label: 'Film' },
    { id: 'brand', label: 'Brand Content' },
  ], [t, lang]);

  const filteredProjects = useMemo(() => {
    if (!projects) return [];
    if (filter === 'all') return projects;
    return projects.filter(p => p.category === filter);
  }, [projects, filter]);

  // Extraire l'ID YouTube/Vimeo de l'URL
  const getVideoEmbedUrl = (url) => {
    if (!url) return null;
    
    // YouTube
    const youtubeMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\s]+)/);
    if (youtubeMatch) {
      return `https://www.youtube.com/embed/${youtubeMatch[1]}?autoplay=1&rel=0`;
    }
    
    // Vimeo
    const vimeoMatch = url.match(/(?:vimeo\.com\/)(\d+)/);
    if (vimeoMatch) {
      return `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`;
    }
    
    return url;
  };

  const handleVideoClick = (project) => {
    if (project.video_url) {
      setSelectedVideo({
        title: project.title,
        url: getVideoEmbedUrl(project.video_url),
        originalUrl: project.video_url
      });
    }
  };

  const closeVideo = () => {
    setSelectedVideo(null);
  };

  // Fermer la modal avec Escape
  React.useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        closeVideo();
      }
    };
    
    if (selectedVideo) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [selectedVideo]);

  if (loading) {
    return (
      <section id="work" className="py-40 px-6 bg-zinc-950 overflow-hidden">
        <div className="max-w-[1800px] mx-auto">
          <motion.h2
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="text-[10vw] font-black text-white leading-none mb-20 tracking-tighter"
          >
            {t('projects.title')}<br />
            <span className="text-zinc-800">{t('projects.subtitle')}</span>
          </motion.h2>
          <div className="flex items-center justify-center h-64">
            <motion.div
              className="w-8 h-8 border-2 border-orange-600 border-t-transparent"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            />
            <span className="ml-4 text-zinc-500 text-sm uppercase tracking-widest">{t('team.loading')}</span>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section id="work" className="py-40 px-6 bg-zinc-950 overflow-hidden">
        <div className="max-w-[1800px] mx-auto">
          <motion.h2
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="text-[10vw] font-black text-white leading-none mb-20 tracking-tighter"
          >
            {t('projects.title')}<br />
            <span className="text-zinc-800">{t('projects.subtitle')}</span>
          </motion.h2>

          {/* Filtres */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex flex-wrap gap-4 mb-16"
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-6 py-3 text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 border ${
                  filter === cat.id
                    ? 'bg-orange-600 text-white border-orange-600'
                    : 'bg-transparent text-zinc-500 border-zinc-800 hover:border-orange-600 hover:text-orange-600'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </motion.div>

          {/* Grille Bento Asymétrique */}
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-12 gap-4 md:gap-6"
            >
              {filteredProjects.length > 0 ? (
                filteredProjects.map((project, index) => {
                  const isLarge = index % 5 === 0;
                  const isWide = index % 5 === 1 || index % 5 === 2;
                  const hasVideo = !!project.video_url;

                  return (
                    <motion.article
                      key={project.id || index}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, duration: 0.6 }}
                      className={`group relative overflow-hidden cursor-pointer ${
                        isLarge
                          ? 'col-span-12 md:col-span-8 row-span-2 aspect-[2/1]'
                          : isWide
                          ? 'col-span-12 md:col-span-6 aspect-video'
                          : 'col-span-12 md:col-span-4 aspect-[4/5]'
                      }`}
                    >
                      <div className="relative w-full h-full bg-zinc-900">
                        {/* Image miniature */}
                        <img
                          src={project.thumbnail_url || 'https://placehold.co/800x600/1a1a1a/333?text=Projet'}
                          alt={project.title || 'Projet'}
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                          loading="lazy"
                          decoding="async"
                          onError={(e) => {
                            e.target.src = 'https://placehold.co/800x600/1a1a1a/333?text=Image+non+disponible';
                          }}
                        />

                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />

                        {/* Bouton lecture vidéo */}
                        {hasVideo && (
                          <div 
                            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleVideoClick(project);
                            }}
                          >
                            <motion.div
                              className="w-20 h-20 bg-orange-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-orange-500 transition-colors shadow-lg"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <Play className="w-8 h-8 text-white ml-1" fill="currentColor" />
                            </motion.div>
                          </div>
                        )}

                        {/* Info projet */}
                        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                          <div className="flex items-end justify-between">
                            <div>
                              <span className="text-orange-600 text-xs uppercase tracking-[0.2em] font-medium">
                                {project.category || 'Catégorie'}
                              </span>
                              <h3 className="text-2xl md:text-3xl font-bold text-white mt-1 group-hover:text-orange-600 transition-colors">
                                {project.title || 'Sans titre'}
                              </h3>
                              <p className="text-zinc-400 text-sm mt-1">
                                {project.client || 'Client'} • {project.year || new Date().getFullYear()}
                              </p>
                            </div>
                            <span className="text-zinc-600 text-xs font-mono">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                          </div>
                        </div>

                        {/* Indicateur vidéo */}
                        {hasVideo && (
                          <div className="absolute top-4 right-4 flex items-center gap-2 bg-black/60 px-3 py-1.5 rounded-full">
                            <Play className="w-3 h-3 text-orange-500" fill="currentColor" />
                            <span className="text-xs text-white font-medium">Vidéo</span>
                          </div>
                        )}
                      </div>
                    </motion.article>
                  );
                })
              ) : (
                <div className="col-span-12 text-center py-20 text-zinc-500">
                  {t('projects.noProjects') || 'Aucun projet trouvé'}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {filteredProjects.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-16 text-center"
            >
              <button className="group inline-flex items-center gap-3 text-zinc-500 hover:text-orange-600 transition-colors duration-300">
                <span className="text-sm uppercase tracking-[0.2em]">{t('projects.viewAll') || 'Voir tout'}</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Modal vidéo */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm"
            onClick={closeVideo}
          >
            {/* Bouton fermer */}
            <button
              onClick={closeVideo}
              className="absolute top-6 right-6 z-10 w-12 h-12 bg-zinc-800 hover:bg-orange-600 rounded-full flex items-center justify-center transition-colors"
              aria-label="Fermer la vidéo"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            {/* Conteneur vidéo */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-6xl mx-4 aspect-video bg-black"
              onClick={(e) => e.stopPropagation()}
            >
              {selectedVideo.url ? (
                <iframe
                  src={selectedVideo.url}
                  title={selectedVideo.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  frameBorder="0"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-zinc-500">
                  <p>URL vidéo non supportée</p>
                  <a 
                    href={selectedVideo.originalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-2 text-orange-500 hover:underline"
                  >
                    Ouvrir dans un nouvel onglet
                  </a>
                </div>
              )}
            </motion.div>

            {/* Titre de la vidéo */}
            <div className="absolute bottom-6 left-0 right-0 text-center">
              <h3 className="text-white text-lg font-medium">{selectedVideo.title}</h3>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ProjectShowcase;
