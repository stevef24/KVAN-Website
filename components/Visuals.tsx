import React from 'react';

interface VisualProps {
  step: number;
}

export const Visuals: React.FC<VisualProps> = ({ step }) => {
  return (
    <div className="w-full h-full absolute inset-0 overflow-hidden pointer-events-none z-0">
      
      {/* Base Grain/Noise Texture */}
      <div className="absolute inset-0 opacity-20 mix-blend-overlay" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>

      {/* Step 1: Dream - Expanding Warmth */}
      <div 
        className={`absolute inset-0 transition-all duration-[1500ms] ease-out transform ${
          step === 0 ? 'opacity-100 scale-100' : 'opacity-0 scale-150'
        }`}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-accent/5 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-blue-500/5 rounded-full blur-[100px] animate-float"></div>
      </div>

      {/* Step 2: Fear - Confined, Darker */}
      <div 
        className={`absolute inset-0 transition-all duration-[1500ms] ease-out transform ${
          step === 1 ? 'opacity-100 scale-100' : step < 1 ? 'opacity-0 scale-90' : 'opacity-0 scale-110'
        }`}
      >
         <div className="absolute bottom-0 left-0 w-full h-[50vh] bg-gradient-to-t from-background via-background/90 to-transparent z-10"></div>
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-foreground/5 rounded-full blur-[80px]"></div>
         <div className="absolute top-[20%] right-[20%] w-[20vw] h-[20vw] border border-foreground/5 rounded-full animate-spin-slow opacity-20"></div>
      </div>

      {/* Step 3: Freedom - Bright, Open, Linear Grid */}
      <div 
        className={`absolute inset-0 transition-all duration-[1500ms] ease-out transform ${
          step === 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
        }`}
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(var(--foreground),0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(var(--foreground),0.02)_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vw] bg-gradient-radial from-accent/5 to-transparent blur-3xl"></div>
      </div>
    </div>
  );
};