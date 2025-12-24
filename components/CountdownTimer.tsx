import React, { useState, useEffect } from 'react';
import { TimeLeft } from '../types';

interface CountdownTimerProps {
  targetDate: Date;
  onComplete: () => void;
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({ targetDate, onComplete }) => {
  const calculateTimeLeft = (): TimeLeft => {
    const difference = +targetDate - +new Date();
    
    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        totalSeconds: Math.floor(difference / 1000),
      };
    }
    
    return { days: 0, hours: 0, minutes: 0, seconds: 0, totalSeconds: 0 };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());
  const [isUrgent, setIsUrgent] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const remaining = calculateTimeLeft();
      setTimeLeft(remaining);
      
      // Check for completion
      if (remaining.totalSeconds <= 0) {
        onComplete();
        clearInterval(timer);
      }
      
      // Urgency mode (last 60 seconds)
      if (remaining.totalSeconds < 60 && remaining.totalSeconds > 0) {
        setIsUrgent(true);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate, onComplete]);

  // Helper to pad numbers
  const pad = (num: number) => num.toString().padStart(2, '0');

  // Component for individual time block
  const TimeBlock = ({ value, label, urgent }: { value: number, label: string, urgent: boolean }) => (
    <div className={`flex flex-col items-center mx-2 sm:mx-4 ${urgent ? 'animate-pulse' : ''}`}>
      <div className="relative group">
        {/* Main Number */}
        <div className={`
          text-5xl sm:text-7xl md:text-9xl font-display font-bold 
          text-transparent bg-clip-text bg-gradient-to-b from-cyan-300 to-blue-600
          drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]
          transition-all duration-300 transform group-hover:scale-110
          ${urgent ? 'text-red-500 from-red-400 to-orange-600 drop-shadow-[0_0_20px_rgba(239,68,68,0.8)] animate-glitch' : ''}
        `}>
          {pad(value)}
        </div>
        
        {/* Reflection/Glow Effect */}
        <div className={`
          absolute top-0 left-0 w-full h-full 
          text-5xl sm:text-7xl md:text-9xl font-display font-bold 
          text-cyan-400 opacity-20 blur-lg pointer-events-none select-none
          ${urgent ? 'text-red-500' : ''}
        `}>
          {pad(value)}
        </div>
      </div>
      
      <span className="mt-4 text-xs sm:text-sm md:text-base uppercase tracking-[0.3em] text-gray-400 font-bold">
        {label}
      </span>
    </div>
  );

  return (
    <div className="flex flex-wrap justify-center items-center z-20 relative p-8 backdrop-blur-sm bg-black/20 rounded-3xl border border-white/10 shadow-2xl">
        <TimeBlock value={timeLeft.days} label="Days" urgent={false} />
        <span className="text-4xl sm:text-6xl md:text-8xl text-gray-600 font-light -mt-8 mx-1">:</span>
        <TimeBlock value={timeLeft.hours} label="Hours" urgent={false} />
        <span className="text-4xl sm:text-6xl md:text-8xl text-gray-600 font-light -mt-8 mx-1">:</span>
        <TimeBlock value={timeLeft.minutes} label="Minutes" urgent={isUrgent} />
        <span className="text-4xl sm:text-6xl md:text-8xl text-gray-600 font-light -mt-8 mx-1">:</span>
        <TimeBlock value={timeLeft.seconds} label="Seconds" urgent={isUrgent} />
    </div>
  );
};

export default CountdownTimer;