import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Shader pour l'effet de distorsion liquide
 * FWA Standard: Background WebGL immersif
 */
const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScrollProgress;
  varying vec2 vUv;

  // Simplex noise function
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m;
    m = m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 uv = vUv;
    
    // Influence de la souris
    vec2 mouseInfluence = (uMouse - 0.5) * 0.1;
    uv += mouseInfluence * (1.0 - length(vUv - uMouse));
    
    // Animation du noise
    float noise1 = snoise(uv * 3.0 + uTime * 0.1);
    float noise2 = snoise(uv * 5.0 - uTime * 0.15);
    float noise3 = snoise(uv * 8.0 + uTime * 0.05);
    
    float combinedNoise = (noise1 * 0.5 + noise2 * 0.3 + noise3 * 0.2);
    
    // Couleurs - palette sombre premium
    vec3 color1 = vec3(0.035, 0.035, 0.043); // #09090b
    vec3 color2 = vec3(0.08, 0.08, 0.1);     // zinc plus clair
    vec3 color3 = vec3(0.976, 0.459, 0.086); // orange-500
    
    // Mix des couleurs basé sur le noise
    vec3 finalColor = mix(color1, color2, combinedNoise * 0.5 + 0.5);
    
    // Accent orange subtil
    float orangeMask = smoothstep(0.3, 0.7, combinedNoise);
    finalColor = mix(finalColor, color3 * 0.15, orangeMask * 0.3);
    
    // Effet de scroll - intensité augmente
    finalColor += color3 * uScrollProgress * 0.05;
    
    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

/**
 * Composant de la scène WebGL
 */
const BackgroundMesh = ({ mousePosition, scrollProgress }) => {
  const meshRef = useRef();
  const { viewport } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uScrollProgress: { value: 0 },
    }),
    []
  );

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.material.uniforms.uTime.value = state.clock.elapsedTime;
      meshRef.current.material.uniforms.uMouse.value.lerp(
        new THREE.Vector2(mousePosition.x, mousePosition.y),
        0.05
      );
      meshRef.current.material.uniforms.uScrollProgress.value = scrollProgress;
    }
  });

  return (
    <mesh ref={meshRef} scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
};

/**
 * WebGLBackground - Background immersif avec Three.js
 */
const WebGLBackground = ({ mousePosition = { x: 0.5, y: 0.5 }, scrollProgress = 0 }) => {
  const containerRef = useRef();
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Vérifier si WebGL est supporté
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setIsVisible(false);
      }
    } catch {
      setIsVisible(false);
    }

    // Gestion de la visibilité
    const handleVisibilityChange = () => {
      setIsVisible(!document.hidden);
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  if (!isVisible) {
    return (
      <div 
        className="fixed inset-0 -z-10"
        style={{
          background: 'linear-gradient(135deg, #09090b 0%, #0c0c10 50%, #09090b 100%)'
        }}
      />
    );
  }

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 -z-10"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 1], fov: 75 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: false,
          alpha: false,
          powerPreference: 'high-performance',
        }}
        style={{
          background: '#09090b',
        }}
      >
        <BackgroundMesh mousePosition={mousePosition} scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
};

export default WebGLBackground;
