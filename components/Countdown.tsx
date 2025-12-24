import React, { useEffect, useState } from 'react';
import { TimeLeft } from '../types';
import { soundManager } from '../utils/SoundManager';

interface CountdownProps {
  targetDate: Date;
  mode: 'f1' | 'general';
  onComplete: () => void;
}

const Countdown: React.FC<CountdownProps> = ({ targetDate, mode, onComplete }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0, totalSeconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        clearInterval(timer);
        onComplete();
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, totalSeconds: 0 });
      } else {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);
        const totalSeconds = Math.floor(difference / 1000);
        
        setTimeLeft({ days, hours, minutes, seconds, totalSeconds });
        
        // Tick sound on every second
        soundManager.playTick(mode);
        
        // Final 10 seconds intensity
        if (totalSeconds <= 10 && totalSeconds > 0 && mode === 'f1') {
           // Maybe trigger extra beep in SoundManager
        }
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate, mode, onComplete]);

  const pad = (n: number) => n.toString().padStart(2, '0');

  const Label = ({ text }: { text: string }) => (
    <span className={`
      block text-xs md:text-sm uppercase tracking-widest mt-2
      ${mode === 'f1' ? 'text-zinc-500 font-sans' : 'text-white/60 font-medium'}
    `}>{text}</span>
  );

  const Digit = ({ val }: { val: number }) => (
    <div className="flex flex-col items-center mx-2 md:mx-6">
      <div className={`
        text-5xl md:text-8xl font-bold tabular-nums transition-all duration-300
        ${mode === 'f1' 
          ? 'font-racing text-white drop-shadow-[0_0_10px_rgba(255,0,0,0.5)]' 
          : 'font-general text-white drop-shadow-lg scale-100'}
      `}>
        {pad(val)}
      </div>
    </div>
  );

  const Separator = () => (
    <div className={`
      text-4xl md:text-6xl -mt-4 mx-1
      ${mode === 'f1' ? 'text-red-600 animate-pulse' : 'text-white/40'}
    `}>:</div>
  );

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-start justify-center">
        <div className="text-center">
          <Digit val={timeLeft.days} />
          <Label text="Days" />
        </div>
        <Separator />
        <div className="text-center">
          <Digit val={timeLeft.hours} />
          <Label text="Hours" />
        </div>
        <Separator />
        <div className="text-center">
          <Digit val={timeLeft.minutes} />
          <Label text="Minutes" />
        </div>
        <Separator />
        <div className="text-center">
          <Digit val={timeLeft.seconds} />
          <Label text="Seconds" />
        </div>
      </div>
      
      {/* Progress Bar (Year based) */}
      <div className={`mt-12 w-full max-w-2xl h-2 rounded-full overflow-hidden ${mode === 'f1' ? 'bg-zinc-800' : 'bg-white/20'}`}>
         {/* Just a visual progress indicator for effect, mocked to 95% for end of year vibe */}
         <div className={`h-full w-[95%] ${mode === 'f1' ? 'bg-red-600 shadow-[0_0_10px_#dc2626]' : 'bg-white'}`}></div>
      </div>
    </div>
  );
};

export default Countdown;
