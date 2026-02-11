import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

/**
 * CursorMagnetic - Curseur custom avec effet magnétique et traînée
 * FWA Gold Standard : Curseur qui réagit magnétiquement aux éléments cliquables
 */
const CursorMagnetic = () => {
  const cursorRef = useRef(null);
  const cursorDotRef = useRef(null);
  const cursorTrailRef = useRef([]);
  const posRef = useRef({ x: 0, y: 0 });
  const velRef = useRef({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [cursorText, setCursorText] = useState('');

  // Nombre de points dans la traînée
  const TRAIL_LENGTH = 8;

  useEffect(() => {
    // Vérifier si on est sur mobile/touch
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const cursor = cursorRef.current;
    const cursorDot = cursorDotRef.current;
    
    // Initialiser les positions de la traînée
    cursorTrailRef.current = Array(TRAIL_LENGTH).fill({ x: 0, y: 0 });

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Calculer la vélocité
      velRef.current.x = mouseX - posRef.current.x;
      velRef.current.y = mouseY - posRef.current.y;
      posRef.current = { x: mouseX, y: mouseY };
    };

    const animate = () => {
      // Lerp smooth pour le curseur principal
      cursorX += (mouseX - cursorX) * 0.15;
      cursorY += (mouseY - cursorY) * 0.15;

      // Mettre à jour la traînée
      cursorTrailRef.current = cursorTrailRef.current.map((pos, i) => {
        const prev = i === 0 ? { x: cursorX, y: cursorY } : cursorTrailRef.current[i - 1];
        return {
          x: pos.x + (prev.x - pos.x) * (0.3 - i * 0.02),
          y: pos.y + (prev.y - pos.y) * (0.3 - i * 0.02),
        };
      });

      // Appliquer les positions
      if (cursor) {
        gsap.set(cursor, {
          x: cursorX,
          y: cursorY,
          xPercent: -50,
          yPercent: -50,
        });
      }

      if (cursorDot) {
        gsap.set(cursorDot, {
          x: mouseX,
          y: mouseY,
          xPercent: -50,
          yPercent: -50,
        });
      }

      // Animer les points de traînée
      cursorTrailRef.current.forEach((pos, i) => {
        const trail = document.querySelector(`.cursor-trail-${i}`);
        if (trail) {
          gsap.set(trail, {
            x: pos.x,
            y: pos.y,
            xPercent: -50,
            yPercent: -50,
            opacity: 1 - (i / TRAIL_LENGTH),
            scale: 1 - (i / TRAIL_LENGTH) * 0.5,
          });
        }
      });

      requestAnimationFrame(animate);
    };

    // Gestion des éléments magnétiques
    const magneticElements = document.querySelectorAll('[data-magnetic]');
    
    const handleMagneticEnter = (e) => {
      setIsHovering(true);
      const text = e.currentTarget.getAttribute('data-cursor-text');
      if (text) setCursorText(text);
    };

    const handleMagneticLeave = () => {
      setIsHovering(false);
      setCursorText('');
    };

    const handleMagneticMove = (e) => {
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      gsap.to(el, {
        x: x * 0.3,
        y: y * 0.3,
        duration: 0.3,
        ease: 'power2.out',
      });
    };

    const handleMagneticLeaveEl = (e) => {
      gsap.to(e.currentTarget, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.3)',
      });
    };

    // Gestion du click
    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    // Event listeners
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    magneticElements.forEach((el) => {
      el.addEventListener('mouseenter', handleMagneticEnter);
      el.addEventListener('mouseleave', handleMagneticLeave);
      el.addEventListener('mousemove', handleMagneticMove);
      el.addEventListener('mouseleave', handleMagneticLeaveEl);
    });

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      
      magneticElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleMagneticEnter);
        el.removeEventListener('mouseleave', handleMagneticLeave);
        el.removeEventListener('mousemove', handleMagneticMove);
        el.removeEventListener('mouseleave', handleMagneticLeaveEl);
      });
    };
  }, []);

  // Ne pas afficher sur mobile
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  return (
    <>
      {/* Traînée du curseur */}
      {Array.from({ length: TRAIL_LENGTH }).map((_, i) => (
        <div
          key={i}
          className={`cursor-trail-${i} fixed top-0 left-0 w-2 h-2 rounded-full 
                     bg-orange-500/30 pointer-events-none z-[9998]
                     hidden md:block`}
          style={{ willChange: 'transform, opacity' }}
        />
      ))}

      {/* Curseur principal (cercle extérieur) */}
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 pointer-events-none z-[9999] hidden md:flex
                    items-center justify-center transition-all duration-300
                    ${isHovering ? 'w-24 h-24' : 'w-10 h-10'}
                    ${isClicking ? 'scale-75' : 'scale-100'}`}
        style={{ willChange: 'transform' }}
      >
        <div
          className={`w-full h-full rounded-full border transition-all duration-300
                     flex items-center justify-center
                     ${isHovering 
                       ? 'border-orange-500 bg-orange-500/10 backdrop-blur-sm' 
                       : 'border-white/50'}`}
        >
          {cursorText && (
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              {cursorText}
            </span>
          )}
        </div>
      </div>

      {/* Point central */}
      <div
        ref={cursorDotRef}
        className={`fixed top-0 left-0 w-1 h-1 rounded-full bg-white 
                   pointer-events-none z-[9999] hidden md:block
                   transition-transform duration-100
                   ${isHovering ? 'scale-0' : 'scale-100'}`}
        style={{ willChange: 'transform' }}
      />
    </>
  );
};

export default CursorMagnetic;