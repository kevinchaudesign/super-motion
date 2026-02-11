import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

/**
 * PageTransition - Transition de page premium
 * FWA Standard: Transitions fluides entre les sections
 */
const PageTransition = ({ children }) => {
  const containerRef = useRef(null);
  const curtainRef = useRef(null);

  useEffect(() => {
    const curtain = curtainRef.current;
    if (!curtain) return;

    // Animation d'entrée
    const tl = gsap.timeline();

    tl.to(curtain, {
      scaleY: 0,
      transformOrigin: 'top',
      duration: 1,
      ease: 'power4.inOut',
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      {/* Rideau de transition */}
      <div
        ref={curtainRef}
        className="fixed inset-0 z-[9998] bg-[#09090b]"
        style={{ transformOrigin: 'bottom' }}
      >
        {/* Logo animé */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-orange-500 flex items-center justify-center">
              <svg
                className="w-8 h-8 text-white"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <div className="text-white font-black text-xl tracking-tight">
              SUPER<span className="text-orange-500">MOTION</span>
            </div>
          </div>
        </div>
      </div>

      {/* Contenu */}
      <div className="opacity-0 animate-fade-in" style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}>
        {children}
      </div>
    </div>
  );
};

export default PageTransition;
