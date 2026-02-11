import React, { useEffect, useRef } from 'react';

/**
 * AudioAmbient - Nappe sonore adaptative
 * FWA Gold Standard : Audio qui évolue selon la section consultée
 */
const AudioAmbient = ({ enabled }) => {
  const audioContextRef = useRef(null);
  const oscillatorsRef = useRef([]);
  const gainNodesRef = useRef([]);
  const currentSectionRef = useRef('hero');

  useEffect(() => {
    if (!enabled) {
      // Arrêter tous les oscillateurs
      oscillatorsRef.current.forEach(osc => {
        try {
          osc.stop();
        } catch (e) {}
      });
      oscillatorsRef.current = [];
      gainNodesRef.current = [];
      return;
    }

    // Créer le contexte audio
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    audioContextRef.current = new AudioContext();
    const ctx = audioContextRef.current;

    // Créer une nappe sonore minimaliste (drone)
    const createDrone = (freq, gain, type = 'sine') => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      osc.type = type;
      osc.frequency.value = freq;
      
      gainNode.gain.value = 0;
      gainNode.gain.setTargetAtTime(gain, ctx.currentTime, 2);
      
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      osc.start();
      
      return { osc, gainNode };
    };

    // Créer plusieurs couches harmoniques
    const drones = [
      createDrone(55, 0.03, 'sine'),    // A1 - fond
      createDrone(110, 0.02, 'sine'),   // A2 - harmonique
      createDrone(82.5, 0.02, 'triangle'), // E2 - couleur
      createDrone(165, 0.01, 'sine'),   // E3 - brillant
    ];

    oscillatorsRef.current = drones.map(d => d.osc);
    gainNodesRef.current = drones.map(d => d.gainNode);

    // Observer les sections pour moduler le son
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const section = entry.target.id;
            currentSectionRef.current = section;
            modulateSound(section, ctx, gainNodesRef.current);
          }
        });
      },
      { threshold: 0.5 }
    );

    // Observer toutes les sections
    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
      oscillatorsRef.current.forEach(osc => {
        try {
          osc.stop();
        } catch (e) {}
      });
      if (ctx.state !== 'closed') {
        ctx.close();
      }
    };
  }, [enabled]);

  // Moduler le son selon la section
  const modulateSound = (section, ctx, gainNodes) => {
    const now = ctx.currentTime;
    
    switch (section) {
      case 'hero':
        // Son riche et ouvert
        gainNodes[0].gain.setTargetAtTime(0.03, now, 1);
        gainNodes[1].gain.setTargetAtTime(0.02, now, 1);
        gainNodes[2].gain.setTargetAtTime(0.02, now, 1);
        gainNodes[3].gain.setTargetAtTime(0.01, now, 1);
        break;
      case 'neural-canvas':
        // Son plus électronique/technologique
        gainNodes[0].gain.setTargetAtTime(0.02, now, 1);
        gainNodes[1].gain.setTargetAtTime(0.03, now, 1);
        gainNodes[2].gain.setTargetAtTime(0.03, now, 1);
        gainNodes[3].gain.setTargetAtTime(0.02, now, 1);
        break;
      case 'categories':
        // Son dynamique
        gainNodes[0].gain.setTargetAtTime(0.025, now, 1);
        gainNodes[1].gain.setTargetAtTime(0.025, now, 1);
        gainNodes[2].gain.setTargetAtTime(0.015, now, 1);
        gainNodes[3].gain.setTargetAtTime(0.02, now, 1);
        break;
      default:
        // Son neutre
        gainNodes.forEach((gn, i) => {
          gn.gain.setTargetAtTime(0.02 - i * 0.005, now, 1);
        });
    }
  };

  return null; // Pas de rendu visuel
};

export default AudioAmbient;