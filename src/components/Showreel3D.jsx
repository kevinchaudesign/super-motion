import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, X, Volume2, VolumeX, Maximize, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/**
 * Showreel3D - Showreel immersif avec audio spatialisé
 * FWA Standard: Intégration plein écran premium
 */
const Showreel3D = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const overlayRef = useRef(null);
  const triggersRef = useRef([]);

  // Animation d'entrée
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 70%',
      once: true,
      onEnter: () => {
        gsap.fromTo(
          section.querySelectorAll('.showreel-element'),
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
        );
      },
    });

    triggersRef.current.push(trigger);

    return () => {
      triggersRef.current.forEach((t) => t.kill());
      triggersRef.current = [];
    };
  }, []);

  // Gestion de l'ouverture/fermeture
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5, ease: 'power2.out' }
      );
    } else {
      document.body.style.overflow = '';
      setIsPlaying(false);
      setIsMuted(true);
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleOpen = () => {
    setIsOpen(true);
    setTimeout(() => setIsPlaying(true), 500);
  };

  const handleClose = () => {
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
      onComplete: () => setIsOpen(false),
    });
  };

  const toggleMute = () => setIsMuted(!isMuted);

  return (
    <>
      {/* Section Preview */}
      <section
        ref={sectionRef}
        id="showreel"
        className="relative py-32 px-6"
        aria-labelledby="showreel-title"
      >
        <div className="max-w-7xl mx-auto">
          <div className="showreel-element grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-900/50 border border-zinc-800 rounded-full">
                <Play className="w-4 h-4 text-orange-500" />
                <span className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-medium">
                  Showreel 2024
                </span>
              </div>

              <h2 
                id="showreel-title" 
                className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter"
              >
                <span className="text-white">NOTRE </span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-400">
                  SHOWREEL
                </span>
              </h2>

              <p className="text-zinc-400 text-lg leading-relaxed max-w-lg">
                3 minutes d'excellence cinématographique. Une sélection de nos meilleures 
                réalisations, où chaque plan raconte une histoire et chaque transition 
                démontre notre maîtrise technique.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={handleOpen}
                  className="cursor-play group flex items-center gap-3 px-8 py-4 bg-orange-500 text-white text-sm font-bold uppercase tracking-wider hover:bg-orange-600 transition-all duration-300"
                  aria-label="Lire le showreel"
                >
                  <Play className="w-5 h-5" fill="currentColor" />
                  Regarder le Showreel
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <a
                  href="#work"
                  className="cursor-interactive flex items-center gap-3 px-8 py-4 border border-zinc-700 text-white text-sm font-bold uppercase tracking-wider hover:border-orange-500 hover:text-orange-500 transition-all duration-300"
                >
                  Voir les Projets
                </a>
              </div>

              {/* Stats */}
              <div className="flex gap-8 pt-6">
                {[
                  { value: '3', label: 'Minutes' },
                  { value: '12', label: 'Projets' },
                  { value: '4K', label: 'Qualité' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="text-2xl font-black text-white">{stat.value}</div>
                    <div className="text-xs uppercase tracking-widest text-zinc-500">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Preview Card */}
            <div className="showreel-element relative group cursor-play" onClick={handleOpen}>
              <div className="relative aspect-video rounded-lg overflow-hidden border border-zinc-800">
                {/* Thumbnail */}
                <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 via-zinc-900 to-zinc-800">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-24 h-24 rounded-full bg-orange-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                      <div className="w-16 h-16 rounded-full bg-orange-500 flex items-center justify-center">
                        <Play className="w-8 h-8 text-white ml-1" fill="currentColor" />
                      </div>
                    </div>
                  </div>
                  {/* Grain overlay */}
                  <div 
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                    }}
                  />
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-orange-500/0 group-hover:bg-orange-500/10 transition-colors duration-300" />

                {/* Duration badge */}
                <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-black/50 backdrop-blur-sm rounded text-xs font-medium text-white">
                  03:24
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-orange-500/30 rounded-tr-lg" />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-2 border-l-2 border-orange-500/30 rounded-bl-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Fullscreen Modal */}
      {isOpen && (
        <div
          ref={overlayRef}
          className="fixed inset-0 z-[100] bg-black flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Lecteur vidéo showreel"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-zinc-800">
            <div className="flex items-center gap-3">
              <Play className="w-5 h-5 text-orange-500" fill="currentColor" />
              <span className="font-bold text-white tracking-tight">SUPER MOTION</span>
              <span className="text-zinc-500">|</span>
              <span className="text-zinc-400 text-sm">Showreel 2024</span>
            </div>
            <button
              onClick={handleClose}
              className="cursor-interactive flex items-center gap-2 px-4 py-2 text-zinc-400 hover:text-white transition-colors"
              aria-label="Fermer le lecteur"
            >
              <span className="text-sm uppercase tracking-wider">Fermer</span>
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Video Container */}
          <div className="flex-1 flex items-center justify-center p-6 md:p-12">
            <div className="relative w-full max-w-7xl aspect-video bg-zinc-950 rounded-lg overflow-hidden border border-zinc-800">
              {/* Video placeholder - remplacer par vraie vidéo */}
              <div className="absolute inset-0 flex items-center justify-center">
                {isPlaying ? (
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-6 rounded-full border-4 border-orange-500/30 border-t-orange-500 animate-spin" />
                    <p className="text-zinc-400">Chargement de la vidéo...</p>
                    <p className="text-zinc-600 text-sm mt-2">
                      Intégration 4K avec audio spatialisé
                    </p>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsPlaying(true)}
                    className="cursor-play w-24 h-24 rounded-full bg-orange-500 flex items-center justify-center hover:scale-110 transition-transform"
                  >
                    <Play className="w-12 h-12 text-white ml-2" fill="currentColor" />
                  </button>
                )}
              </div>

              {/* Video element (caché pour l'instant) */}
              <video
                ref={videoRef}
                className="absolute inset-0 w-full h-full object-cover hidden"
                muted={isMuted}
                loop
                playsInline
              >
                {/* Sources vidéo à ajouter */}
                <track kind="captions" src="" label="Français" />
              </video>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between p-6 border-t border-zinc-800">
            <div className="flex items-center gap-4">
              <button
                onClick={toggleMute}
                className="cursor-interactive flex items-center gap-2 px-4 py-2 text-zinc-400 hover:text-white transition-colors"
                aria-label={isMuted ? 'Activer le son' : 'Couper le son'}
              >
                {isMuted ? (
                  <>
                    <VolumeX className="w-5 h-5" />
                    <span className="text-sm uppercase tracking-wider">Son désactivé</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-5 h-5" />
                    <span className="text-sm uppercase tracking-wider">Audio spatialisé</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-4">
              <button
                className="cursor-interactive flex items-center gap-2 px-4 py-2 text-zinc-400 hover:text-white transition-colors"
                aria-label="Plein écran"
              >
                <Maximize className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Showreel3D;
