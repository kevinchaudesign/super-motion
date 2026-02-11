import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Layers, Eye, Cpu, Palette, Play } from 'lucide-react';

/**
 * NeuralCanvas - Feature Signature FWA
 * Interface interactive qui revele les couches de production
 */
const NeuralCanvas = () => {
  const sectionRef = useRef(null);
  const [activeLayer, setActiveLayer] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const layers = [
    {
      id: 'storyboard',
      title: 'Concept',
      subtitle: 'Storyboard Initial',
      icon: Palette,
      color: '#F59E0B',
      description: 'Les premieres esquisses, les intentions visuelles, la narration brute.',
      image: 'https://images.unsplash.com/photo-1544531585-9847b68c8c86?w=800&q=80',
    },
    {
      id: 'wireframe',
      title: 'Structure',
      subtitle: 'Wireframe & Blocking',
      icon: Layers,
      color: '#3B82F6',
      description: 'La construction spatiale, le rythme, les mouvements de camera.',
      image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800&q=80',
    },
    {
      id: 'render',
      title: 'Production',
      subtitle: 'Render Final',
      icon: Eye,
      color: '#10B981',
      description: 'L execution technique, la lumiere, les materiaux, le rendu.',
      image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80',
    },
    {
      id: 'ai',
      title: 'Enhancement',
      subtitle: 'AI Boosted',
      icon: Cpu,
      color: '#8B5CF6',
      description: 'L intelligence artificielle repousse les limites du realisme.',
      image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.neural-title', {
        y: 80,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
      });

      gsap.from('.neural-canvas-container', {
        y: 100,
        opacity: 0,
        duration: 1.2,
        delay: 0.3,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          once: true,
        },
      });

      gsap.from('.layer-btn', {
        x: -50,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        delay: 0.5,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveLayer((prev) => (prev + 1) % layers.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isPlaying, layers.length]);

  return (
    <section 
      ref={sectionRef}
      id="neural-canvas" 
      className="relative py-32 overflow-hidden bg-black"
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" 
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,107,0,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,107,0,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }} 
        />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-500/30 bg-orange-500/5 mb-6">
            <Cpu className="w-4 h-4 text-orange-500" />
            <span className="text-sm text-orange-400 uppercase tracking-wider">Feature Signature</span>
          </div>
          <h2 className="neural-title text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter mb-4">
            The Neural Canvas
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Devolez les couches cachees de la creation. Du concept initial au rendu final booste par IA.
          </p>
        </div>

        <div className="neural-canvas-container grid lg:grid-cols-[300px,1fr] gap-8">
          <div className="space-y-3">
            {layers.map((layer, index) => (
              <button
                key={layer.id}
                onClick={() => { setActiveLayer(index); setIsPlaying(false); }}
                className={`layer-btn w-full text-left p-4 rounded-xl border transition-all duration-500 group
                  ${activeLayer === index 
                    ? 'border-orange-500 bg-orange-500/10' 
                    : 'border-zinc-800 bg-zinc-900/30 hover:border-zinc-700'}`}
              >
                <div className="flex items-center gap-4">
                  <div 
                    className="w-12 h-12 rounded-lg flex items-center justify-center transition-colors"
                    style={{ 
                      backgroundColor: activeLayer === index ? layer.color : '#27272a',
                    }}
                  >
                    <layer.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className={`font-bold transition-colors ${activeLayer === index ? 'text-white' : 'text-zinc-400'}`}>
                      {layer.title}
                    </div>
                    <div className="text-xs text-zinc-500 uppercase tracking-wider">
                      {layer.subtitle}
                    </div>
                  </div>
                  <div className={`w-2 h-2 rounded-full transition-all duration-300
                    ${activeLayer === index ? 'bg-orange-500 scale-125' : 'bg-zinc-700'}`} />
                </div>
              </button>
            ))}

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={`w-full mt-6 py-3 rounded-xl border flex items-center justify-center gap-2 transition-all
                ${isPlaying 
                  ? 'border-orange-500 bg-orange-500/10 text-orange-400' 
                  : 'border-zinc-800 text-zinc-400 hover:border-zinc-700'}`}
            >
              <Play className={`w-4 h-4 ${isPlaying ? 'fill-current' : ''}`} />
              <span className="text-sm font-medium">
                {isPlaying ? 'Pause Demo' : 'Play Demo'}
              </span>
            </button>
          </div>

          <div className="relative aspect-video rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950">
            {layers.map((layer, index) => (
              <div
                key={layer.id}
                className={`absolute inset-0 transition-all duration-700
                  ${activeLayer === index ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
              >
                <img 
                  src={layer.image}
                  alt={layer.title}
                  className="w-full h-full object-cover"
                />
                <div 
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(135deg, ${layer.color}20 0%, transparent 50%)`,
                  }}
                />
              </div>
            ))}

            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black/80 to-transparent">
              <div className="flex items-end justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    {layers.map((_, i) => (
                      <div 
                        key={i}
                        className={`h-1 rounded-full transition-all duration-500
                          ${i === activeLayer ? 'w-8 bg-orange-500' : 'w-2 bg-zinc-600'}`} 
                      />
                    ))}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-1">
                    {layers[activeLayer].title}
                  </h3>
                  <p className="text-zinc-300 text-sm max-w-md">
                    {layers[activeLayer].description}
                  </p>
                </div>
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: layers[activeLayer].color }}
                >
                  {React.createElement(layers[activeLayer].icon, { className: 'w-8 h-8 text-white' })}
                </div>
              </div>
            </div>

            <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-orange-500/50" />
            <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-orange-500/50" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-orange-500/50" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-orange-500/50" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default NeuralCanvas;