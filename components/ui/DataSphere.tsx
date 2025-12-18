import React, { useEffect, useRef } from 'react';

interface DataSphereProps {
  progress: number; // 0 to 1
  theme: 'light' | 'dark';
  mouseX?: number;
  mouseY?: number;
}

export const DataSphere: React.FC<DataSphereProps> = ({ progress, theme, mouseX = 0, mouseY = 0 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let internalRotation = 0;
    
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    // Physics constants
    const getRadius = () => {
      if (progress < 0.35) { // DREAM
        return lerp(200, 120, progress / 0.35);
      } else if (progress < 0.7) { // FEAR (Singularity)
        return lerp(120, 60, (progress - 0.35) / 0.35);
      } else { // FREEDOM (Supernova)
        return lerp(60, 800, (progress - 0.7) / 0.3);
      }
    };

    const getSpeed = () => {
      if (progress < 0.7) return lerp(0.001, 0.015, progress); 
      return 0.005; // Freedom is fast but stable
    };

    const getJitter = () => {
      // High vibration during the "Barrier" phase
      if (progress > 0.35 && progress < 0.7) {
        return Math.sin(Date.now() * 0.1) * lerp(0, 10, (progress - 0.35) / 0.35);
      }
      return 0;
    };

    const getColor = (z: number, radius: number) => {
      const opacity = Math.max(0, (z + radius) / (radius * 2));
      
      if (progress > 0.65) {
        const orangeT = Math.min(1, (progress - 0.65) * 3);
        return `rgba(255, 79, 0, ${opacity * orangeT * 0.9})`;
      }
      
      const alpha = theme === 'dark' ? 0.3 : 0.5;
      return `rgba(${theme === 'dark' ? '255, 255, 255' : '0, 0, 0'}, ${opacity * alpha})`;
    };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    const chars = '·•+';
    
    class Particle {
      x: number; y: number; z: number;
      char: string;
      constructor(x: number, y: number, z: number) {
        this.x = x;
        this.y = y;
        this.z = z;
        this.char = chars[Math.floor(Math.random() * chars.length)];
      }
    }

    const init = () => {
      particles = [];
      const numParticles = 1400;
      const refRadius = 200;
      for (let i = 0; i < numParticles; i++) {
        const phi = Math.acos(-1 + (2 * i) / numParticles);
        const theta = Math.sqrt(numParticles * Math.PI) * phi;
        particles.push(new Particle(
          refRadius * Math.cos(theta) * Math.sin(phi),
          refRadius * Math.sin(phi) * Math.sin(theta),
          refRadius * Math.cos(phi)
        ));
      }
    };

    const animate = () => {
      const radius = getRadius();
      const jitter = getJitter();
      internalRotation += getSpeed();
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const refRadius = 200;
      const scaleFactor = radius / refRadius;
      const tiltX = (mouseY / window.innerHeight) * 0.4;
      const tiltY = (mouseX / window.innerWidth) * 0.4;

      particles.forEach(p => {
        const px = p.x * scaleFactor + jitter;
        const py = p.y * scaleFactor + jitter;
        const pz = p.z * scaleFactor;

        // Rotation
        const ry_x = Math.cos(internalRotation + tiltY) * px + Math.sin(internalRotation + tiltY) * pz;
        const ry_z = -Math.sin(internalRotation + tiltY) * px + Math.cos(internalRotation + tiltY) * pz;
        const rx_y = Math.cos(internalRotation + tiltX) * py - Math.sin(internalRotation + tiltX) * ry_z;
        const rx_z = Math.sin(internalRotation + tiltX) * py + Math.cos(internalRotation + tiltX) * ry_z;

        const perspective = 900;
        const scaleProjected = perspective / (perspective - rx_z);
        
        const screenX = (ry_x * scaleProjected) + canvas.width / 2;
        const screenY = (rx_y * scaleProjected) + canvas.height / 2;

        const fontSize = 7 * scaleProjected;
        ctx.font = `${fontSize}px serif`;
        ctx.fillStyle = getColor(rx_z, radius);
        ctx.fillText(p.char, screenX, screenY);
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    init();
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [progress, theme, mouseX, mouseY]);

  return (
    <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" />
  );
};