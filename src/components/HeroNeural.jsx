import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Play } from 'lucide-react';

/**
 * HeroNeural - Section Hero avec effets WebGL et typographie responsive
 * FWA Gold Standard : Variable fonts qui réagissent au scroll
 */
const HeroNeural = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animation d'entrée
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      
      tl.from('.hero-badge', { y: 30, opacity: 0, duration: 1, delay: 1.8 })
        .from('.hero-title-line', { 
          y: 100, 
          opacity: 0, 
          rotationX: 45,
          stagger: 0.15,
          duration: 1.2,
          transformOrigin: 'bottom center',
        }, '-=0.6')
        .from('.hero-subtitle', { y: 30, opacity: 0, duration: 1 }, '-=0.8')
        .from('.hero-cta', { y: 30, opacity: 0, stagger: 0.1, duration: 0.8 }, '-=0.6')
        .from('.hero-scroll', { opacity: 0, duration: 1 }, '-=0.4');

      // Animation au scroll - Variable font qui s'étire
      gsap.to('.hero-title-main', {
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
        fontWeight: 100,
        letterSpacing: '0.2em',
        opacity: 0.3,
        ease: 'none',
      });

      // Parallax des éléments
      gsap.to('.hero-badge', {
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
        y: -100,
        ease: 'none',
      });
    }, heroRef);

    // Canvas WebGL - Neural Network Effect
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx2d = canvas.getContext('2d');
      let animationId;
      let particles = [];
      
      const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };
      resize();
      window.addEventListener('resize', resize);

      // Créer les particules
      const particleCount = window.matchMedia('(pointer: coarse)').matches ? 15 : 30;
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius: Math.random() * 2 + 1,
        });
      }

      let frameCount = 0;
      const animate = () => {
        frameCount++;
        // Render tous les 2 frames pour performance
        if (frameCount % 2 === 0) {
          ctx2d.clearRect(0, 0, canvas.width, canvas.height);
          
          // Mettre à jour et dessiner les particules
          particles.forEach((p, i) => {
            p.x += p.vx;
            p.y += p.vy;
            
            // Rebond sur les bords
            if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
            
            // Dessiner la particule
            ctx2d.beginPath();
            ctx2d.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx2d.fillStyle = 'rgba(255, 107, 0, 0.6)';
            ctx2d.fill();
            
            // Connexions
            if (i % 3 === 0) { // Seulement 1/3 des connexions pour perf
              particles.slice(i + 1).forEach((p2, j) => {
                if (j % 2 !== 0) return; // Skip pour perf
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 150) {
                  ctx2d.beginPath();
                  ctx2d.moveTo(p.x, p.y);
                  ctx2d.lineTo(p2.x, p2.y);
                  ctx2d.strokeStyle = `rgba(255, 107, 0, ${0.15 * (1 - dist / 150)})`;
                  ctx2d.lineWidth = 0.5;
                  ctx2d.stroke();
                }
              });
            }
          });
        }
        
        animationId = requestAnimationFrame(animate);
      };
      animate();

      return () => {
        cancelAnimationFrame(animationId);
        window.removeEventListener('resize', resize);
        ctx.revert();
      };
    }

    return () => ctx.revert();
  }, []);

  const scrollToNext = () => {
    const nextSection = document.getElementById('stats');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={heroRef}
      id="hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Canvas */}
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 z-0"
        style={{ opacity: 0.6 }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black z-[1]" />
      
      {/* Animated orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-orange-500/10 blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-orange-500/5 blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="hero-badge inline-flex items-center gap-3 px-5 py-2 rounded-full border border-orange-500/30 bg-orange-500/5 backdrop-blur-sm mb-8">
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          <span className="text-sm font-medium text-orange-400 tracking-wider uppercase">
            2026 Edition • Now Open
          </span>
        </div>

        {/* Main Title */}
        <h1 ref={titleRef} className="mb-6">
          <span className="hero-title-line block overflow-hidden">
            <span className="hero-title-main block text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-white tracking-tighter"
                  style={{ fontFamily: 'system-ui', willChange: 'transform, opacity, letter-spacing' }}>
              NEURAL
            </span>
          </span>
          <span className="hero-title-line block overflow-hidden">
            <span className="block text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter"
                  style={{ 
                    fontFamily: 'system-ui',
                    WebkitTextStroke: '2px rgba(255, 107, 0, 0.8)',
                    color: 'transparent',
                  }}>
              DREAMS
            </span>
          </span>
        </h1>

        {/* Subtitle */}
        <p className="hero-subtitle text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed">
          La compétition créative mondiale où l'humain et la machine coexistent. 
          <span className="text-white"> We code emotions.</span>
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="#gallery"
            onClick={(e) => { e.preventDefault(); document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="hero-cta group relative px-8 py-4 bg-orange-500 text-black font-bold text-sm uppercase tracking-wider rounded-full overflow-hidden transition-transform hover:scale-105"
            data-magnetic
            data-cursor-text="View"
          >
            <span className="relative z-10 flex items-center gap-2">
              Explorer les œuvres
              <Play className="w-4 h-4 fill-current" />
            </span>
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </a>
          
          <a 
            href="#submit"
            className="hero-cta group px-8 py-4 border border-zinc-700 text-white font-bold text-sm uppercase tracking-wider rounded-full hover:border-orange-500 hover:text-orange-500 transition-all duration-300"
            data-magnetic
          >
            Soumettre un projet
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <button 
        onClick={scrollToNext}
        className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-zinc-500 hover:text-white transition-colors"
        aria-label="Scroll to next section"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ArrowDown className="w-5 h-5 animate-bounce" />
      </button>

      {/* Side info */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-8 z-10">
        <div className="text-zinc-600 text-xs uppercase tracking-widest [writing-mode:vertical-lr]">
          SuperMotion Awards
        </div>
        <div className="w-px h-20 bg-gradient-to-b from-orange-500 to-transparent mx-auto" />
      </div>

      <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-8 z-10">
        <div className="text-zinc-600 text-xs uppercase tracking-widest [writing-mode:vertical-lr] rotate-180">
          Neural Dreams Edition
        </div>
        <div className="w-px h-20 bg-gradient-to-b from-transparent to-orange-500 mx-auto" />
      </div>
    </section>
  );
};

export default HeroNeural;