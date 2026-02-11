import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * Hook pour tracker la position de la souris avec lissage
 * FWA Standard: Cursor-aware interactions avec easing
 */
export const useMousePosition = (options = {}) => {
  const { smooth = true, ease = 0.1 } = options;
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [normalizedPosition, setNormalizedPosition] = useState({ x: 0.5, y: 0.5 });
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    targetRef.current = {
      x: e.clientX,
      y: e.clientY,
    };

    if (!smooth) {
      setPosition(targetRef.current);
      setNormalizedPosition({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    }
  }, [smooth]);

  useEffect(() => {
    if (!smooth) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }

    // Animation loop pour le lissage
    const animate = () => {
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * ease;
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * ease;

      setPosition({ ...currentRef.current });
      setNormalizedPosition({
        x: currentRef.current.x / window.innerWidth,
        y: currentRef.current.y / window.innerHeight,
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [smooth, ease, handleMouseMove]);

  return { position, normalizedPosition };
};

export default useMousePosition;
