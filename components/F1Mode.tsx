import React, { useEffect } from 'react';
import Countdown from './Countdown';
import { soundManager } from '../utils/SoundManager';

interface F1ModeProps {
  targetDate: Date;
  isNewYear: boolean;
  onComplete: () => void;
}

const F1Mode: React.FC<F1ModeProps> = ({ targetDate, isNewYear, onComplete }) => {

  useEffect(() => {
    soundManager.playEngineRev();
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-carbon text-white font-['Racing_Sans_One'] overflow-hidden flex flex-col items-center justify-center select-none">
      
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
         <div className="absolute top-1/4 left-0 w-full h-[1px] bg-red-600"></div>
         <div className="absolute bottom-1/4 left-0 w-full h-[1px] bg-red-600"></div>
         {/* Speed lines */}
         <div className="absolute top-0 right-20 w-[1px] h-full bg-gradient-to-b from-transparent via-red-600 to-transparent opacity-50"></div>
         <div className="absolute top-0 left-20 w-[1px] h-full bg-gradient-to-b from-transparent via-red-600 to-transparent opacity-50"></div>
      </div>

      {/* Start Lights Decoration */}
      {!isNewYear && (
        <div className="absolute top-10 md:top-20 flex gap-4 bg-black p-4 rounded-xl border border-zinc-800 shadow-2xl z-10">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-black border-2 border-zinc-700 relative overflow-hidden">
               <div className="absolute inset-2 rounded-full bg-red-600 opacity-20"></div>
               {/* Simulate lights turning on based on seconds (simple animation) */}
               <div className={`absolute inset-2 rounded-full bg-red-600 shadow-[0_0_15px_#dc2626] animate-pulse duration-700`}></div>
            </div>
          ))}
        </div>
      )}

      {/* Car Animation */}
      <div className="absolute bottom-1/3 left-0 w-32 h-10 md:w-64 md:h-20 bg-red-600 blur-sm animate-racecar z-0 opacity-60"></div>
      
      {/* Main Content */}
      <div className="z-10 relative text-center">
        {isNewYear ? (
          <div className="animate-bounce">
            <h1 className="text-6xl md:text-9xl text-red-600 uppercase italic tracking-tighter drop-shadow-[0_0_30px_rgba(220,38,38,0.8)]">
              2026 SEASON
            </h1>
            <h2 className="text-2xl md:text-4xl text-white mt-4 italic">LIGHTS OUT AND AWAY WE GO!</h2>
            <div className="mt-8 flex justify-center gap-2">
               {/* Confetti / Fireworks simulation could go here or be global */}
            </div>
          </div>
        ) : (
          <>
            <div className="mb-12">
               <h2 className="text-xl md:text-2xl text-red-500 tracking-widest uppercase mb-2">2026 SEASON</h2>
               <h1 className="text-4xl md:text-6xl text-white uppercase italic">COUNTDOWN TO 2026</h1>
            </div>
            <Countdown targetDate={targetDate} mode="f1" onComplete={onComplete} />
          </>
        )}
      </div>

      {/* Footer Decals */}
      <div className="absolute bottom-4 left-4 text-zinc-600 text-xs tracking-widest uppercase">
        OFFICIAL TIMING PARTNER
      </div>
    </div>
  );
};

export default F1Mode;