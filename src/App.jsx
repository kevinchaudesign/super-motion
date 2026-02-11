import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Components
import CursorMagnetic from './components/CursorMagnetic';
import GrainOverlay from './components/GrainOverlay';
import AudioAmbient from './components/AudioAmbient';
import NavigationOrbital from './components/NavigationOrbital';
import HeroSection from './components/HeroSection';
import HybridLab from './components/HybridLab';
import ProjectShowcase from './components/ProjectShowcase';
import TalentGrid from './components/TalentGrid';
import Footer from './components/Footer';

// Hooks
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { useSupabase } from './lib/SupabaseContext';

/**
 * App - FWA-Level Experience
 * 
 * Architecture:
 * - Supabase Context for real-time data
 * - Lenis smooth scroll for luxury feel
 * - Framer Motion for page transitions
 * - Real-time subscriptions ready
 */
function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 });
  
  // Initialize smooth scroll (FWA standard)
  useSmoothScroll();
  
  // Access Supabase for loading state coordination
  const { loading: dataLoading } = useSupabase();

  // Loading screen with minimum display time
  useEffect(() => {
    const minLoadTime = 2000;
    const startTime = Date.now();

    const checkLoading = () => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, minLoadTime - elapsed);
      
      setTimeout(() => {
        setIsLoading(false);
      }, remaining);
    };

    checkLoading();
  }, []);

  // Track mouse position for HeroSection
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="bg-black text-white overflow-x-hidden">
      {/* FWA Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div 
            className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
            initial={{ opacity: 1 }}
            exit={{ 
              opacity: 0,
              transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
            }}
          >
            <div className="text-center">
              <motion.div 
                className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-6"
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                SUPER<span className="text-orange-600">MOTION</span>
              </motion.div>
              
              {/* Progress bar */}
              <div className="w-48 h-[2px] bg-zinc-900 mx-auto overflow-hidden">
                <motion.div 
                  className="h-full bg-orange-600"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1.5, ease: 'easeInOut' }}
                />
              </div>
              
              <motion.p 
                className="text-zinc-600 text-sm mt-6 tracking-[0.3em] uppercase font-medium"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {dataLoading ? 'Connexion Supabase...' : 'Prêt'}
              </motion.p>
              
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <CursorMagnetic />
        <GrainOverlay />
        <AudioAmbient enabled={audioEnabled} onToggle={() => setAudioEnabled(!audioEnabled)} />
        <NavigationOrbital />

        <HeroSection mousePosition={mousePosition} />
        <HybridLab />
        
        {/* FWA Project Showcase - Asymmetric Bento Grid */}
        <ProjectShowcase />
        
        {/* FWA Talent Grid - Monumental Typography */}
        <TalentGrid />
        
        <Footer />
      </motion.main>

      {/* Audio Toggle */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: isLoading ? 0 : 1, scale: isLoading ? 0.8 : 1 }}
        transition={{ delay: 0.5 }}
        onClick={() => setAudioEnabled(!audioEnabled)}
        className="fixed bottom-8 right-8 z-50 w-14 h-14 border border-zinc-800 bg-black/80 
                   backdrop-blur-md flex items-center justify-center 
                   hover:border-orange-600 hover:text-orange-500 transition-all duration-300
                   group"
      >
        <span className="text-lg">
          {audioEnabled ? '🔊' : '🔇'}
        </span>
        
        {/* Hover indicator */}
        <span className="absolute -top-8 right-0 text-xs text-zinc-500 uppercase tracking-widest 
                        opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          {audioEnabled ? 'Mute' : 'Sound'}
        </span>
      </motion.button>

    </div>
  );
}

export default App;
