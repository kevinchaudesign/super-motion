import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * KineticText - Texte avec animation cinétique
 * FWA Standard: Typographie audacieuse, animations de lettres fluides
 */
const KineticText = ({
  children,
  as: Component = 'span',
  className = '',
  animation = 'chars', // 'chars', 'words', 'lines', 'reveal'
  stagger = 0.02,
  duration = 0.8,
  delay = 0,
  triggerOnScroll = true,
  once = true,
}) => {
  const containerRef = useRef(null);
  const triggersRef = useRef([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const text = container.textContent;
    let elements = [];

    // Créer les éléments selon le type d'animation
    if (animation === 'chars') {
      container.innerHTML = text
        .split('')
        .map((char, i) =>
          char === ' '
            ? `<span class="inline-block">&nbsp;</span>`
            : `<span class="kinetic-char inline-block" style="opacity: 0; transform: translateY(100%)">${char}</span>`
        )
        .join('');
      elements = container.querySelectorAll('.kinetic-char');
    } else if (animation === 'words') {
      container.innerHTML = text
        .split(' ')
        .map(
          (word, i) =>
            `<span class="kinetic-word inline-block overflow-hidden" style="margin-right: 0.25em;"><span class="inline-block" style="opacity: 0; transform: translateY(100%)">${word}</span></span>`
        )
        .join(' ');
      elements = container.querySelectorAll('.kinetic-word > span');
    } else if (animation === 'reveal') {
      container.innerHTML = `<span class="kinetic-reveal inline-block" style="clip-path: inset(0 100% 0 0)">${text}</span>`;
      elements = container.querySelectorAll('.kinetic-reveal');
    }

    // Animation
    const tl = gsap.timeline({
      scrollTrigger: triggerOnScroll
        ? {
            trigger: container,
            start: 'top 80%',
            once: once,
          }
        : null,
    });

    if (animation === 'reveal') {
      tl.to(elements, {
        clipPath: 'inset(0 0% 0 0)',
        duration: duration,
        ease: 'power3.out',
        delay: delay,
      });
    } else {
      tl.to(elements, {
        opacity: 1,
        y: '0%',
        duration: duration,
        stagger: stagger,
        ease: 'power3.out',
        delay: delay,
      });
    }

    // Stocker les triggers pour le cleanup
    if (tl.scrollTrigger) {
      triggersRef.current.push(tl.scrollTrigger);
    }

    return () => {
      triggersRef.current.forEach((trigger) => trigger.kill());
      triggersRef.current = [];
    };
  }, [animation, stagger, duration, delay, triggerOnScroll, once]);

  const Tag = Component;

  return (
    <Tag ref={containerRef} className={className}>
      {children}
    </Tag>
  );
};

/**
 * SplitText - Composant pour diviser le texte en spans
 */
export const SplitText = ({ children, className = '' }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const text = container.textContent;
    container.innerHTML = text
      .split('')
      .map((char) =>
        char === ' '
          ? '<span class="split-char inline-block">&nbsp;</span>'
          : `<span class="split-char inline-block">${char}</span>`
      )
      .join('');
  }, [children]);

  return (
    <span ref={containerRef} className={className}>
      {children}
    </span>
  );
};

export default KineticText;
