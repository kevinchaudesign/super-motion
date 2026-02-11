import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

/**
 * CursorFollower - Curseur personnalisé premium
 * FWA Standard: Micro-interactions premium, cursor-aware
 */
const CursorFollower = () => {
  const cursorRef = useRef(null);
  const cursorDotRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Détecter les appareils tactiles
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouchDevice(true);
      return;
    }

    const cursor = cursorRef.current;
    const cursorDot = cursorDotRef.current;
    if (!cursor || !cursorDot) return;

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let dotX = 0;
    let dotY = 0;
    let rafId = null;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {
      // Lissage différent pour le cercle et le point
      cursorX += (mouseX - cursorX) * 0.15;
      cursorY += (mouseY - cursorY) * 0.15;
      dotX += (mouseX - dotX) * 0.35;
      dotY += (mouseY - dotY) * 0.35;

      cursor.style.transform = `translate(${cursorX - 20}px, ${cursorY - 20}px)`;
      cursorDot.style.transform = `translate(${dotX - 4}px, ${dotY - 4}px)`;

      rafId = requestAnimationFrame(animate);
    };

    // Gestion des éléments interactifs
    const handleMouseEnter = (e) => {
      const target = e.target;
      setIsHovering(true);
      
      if (target.dataset.cursorText) {
        setCursorText(target.dataset.cursorText);
      }
      
      if (target.classList.contains('cursor-view')) {
        setCursorText('Voir');
      } else if (target.classList.contains('cursor-drag')) {
        setCursorText('Drag');
      } else if (target.classList.contains('cursor-play')) {
        setCursorText('Play');
      }
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
      setCursorText('');
    };

    // Ajouter les écouteurs
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafId = requestAnimationFrame(animate);

    // Sélectionner tous les éléments interactifs
    const interactiveElements = document.querySelectorAll(
      'a, button, [role="button"], input, textarea, .cursor-interactive, .cursor-view, .cursor-drag, .cursor-play'
    );

    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  // Mettre à jour les écouteurs quand le DOM change
  useEffect(() => {
    if (isTouchDevice) return;

    const observer = new MutationObserver(() => {
      const interactiveElements = document.querySelectorAll(
        'a, button, [role="button"], input, textarea, .cursor-interactive, .cursor-view, .cursor-drag, .cursor-play'
      );

      interactiveElements.forEach((el) => {
        el.addEventListener('mouseenter', () => {
          setIsHovering(true);
          if (el.dataset.cursorText) setCursorText(el.dataset.cursorText);
          if (el.classList.contains('cursor-view')) setCursorText('Voir');
          if (el.classList.contains('cursor-drag')) setCursorText('Drag');
          if (el.classList.contains('cursor-play')) setCursorText('Play');
        });
        el.addEventListener('mouseleave', () => {
          setIsHovering(false);
          setCursorText('');
        });
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, [isTouchDevice]);

  if (isTouchDevice) return null;

  return (
    <>
      {/* Cercle extérieur */}
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 w-10 h-10 pointer-events-none z-[9999] mix-blend-difference
          flex items-center justify-center transition-all duration-300 ease-out
          ${isHovering ? 'scale-150' : 'scale-100'}
          ${cursorText ? 'bg-white' : 'border border-white/50 bg-transparent'}`}
        style={{ willChange: 'transform' }}
      >
        {cursorText && (
          <span className="text-[8px] font-bold uppercase tracking-widest text-black">
            {cursorText}
          </span>
        )}
      </div>
      
      {/* Point central */}
      <div
        ref={cursorDotRef}
        className={`fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999]
          bg-orange-500 transition-transform duration-150 ease-out
          ${isHovering ? 'scale-0' : 'scale-100'}`}
        style={{ willChange: 'transform' }}
      />
    </>
  );
};

export default CursorFollower;
