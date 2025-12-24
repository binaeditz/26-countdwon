import React, { useEffect } from 'react';
import Countdown from './Countdown';

interface GeneralModeProps {
  targetDate: Date;
  isNewYear: boolean;
  onComplete: () => void;
}

const GeneralMode: React.FC<GeneralModeProps> = ({ targetDate, isNewYear, onComplete }) => {
  
  // Particle generator for background
  const particles = [...Array(20)].map((_, i) => ({
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 5}s`,
    duration: `${5 + Math.random() * 5}s`,
    size: `${10 + Math.random() * 30}px`,
    bg: Math.random() > 0.5 ? 'bg-purple-400' : 'bg-pink-400'
  }));

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white font-['Outfit'] overflow-hidden flex flex-col items-center justify-center select-none">
      
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p, i) => (
          <div 
            key={i}
            className={`particle absolute rounded-full opacity-0 blur-xl ${p.bg}`}
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
              animationDuration: p.duration
            }}
          />
        ))}
      </div>

      <div className="z-10 relative text-center">
        {isNewYear ? (
          <div className="animate-[pulse_2s_infinite]">
            <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-pink-200 to-yellow-200 drop-shadow-lg mb-4">
              HAPPY NEW YEAR
            </h1>
            <h2 className="text-4xl md:text-9xl font-bold text-white drop-shadow-xl">2026</h2>
          </div>
        ) : (
          <>
            <div className="mb-8 md:mb-12">
               <span className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-md text-sm md:text-base tracking-wider border border-white/20 mb-4">
                 ✨ The Future Awaits
               </span>
               <h1 className="text-3xl md:text-5xl font-light">Counting down to <b className="font-bold">2026</b></h1>
            </div>
            <Countdown targetDate={targetDate} mode="general" onComplete={onComplete} />
          </>
        )}
      </div>
    </div>
  );
};

export default GeneralMode;
