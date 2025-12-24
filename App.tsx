import React, { useState, useEffect } from 'react';
import F1Mode from './components/F1Mode';
import GeneralMode from './components/GeneralMode';
import ModeToggle from './components/ModeToggle';
import Controls from './components/Controls';
import Fireworks from './components/Fireworks';
import { AppMode } from './types';
import { soundManager } from './utils/SoundManager';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>('f1');
  const [muted, setMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isNewYear, setIsNewYear] = useState(false);

  // Target: Jan 1, 2026 00:00:00
  const targetDate = new Date('2026-01-01T00:00:00');

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'm') {
        const newVal = !muted;
        setMuted(newVal);
        soundManager.setMute(newVal);
      }
      if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [muted]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const handleComplete = () => {
    setIsNewYear(true);
    soundManager.playExplosion();
  };

  const switchMode = (newMode: AppMode) => {
    setMode(newMode);
    soundManager.playClick();
  };

  return (
    <div className="relative w-full h-screen">
      
      {/* Dynamic Content based on Mode */}
      {mode === 'f1' ? (
        <F1Mode targetDate={targetDate} isNewYear={isNewYear} onComplete={handleComplete} />
      ) : (
        <GeneralMode targetDate={targetDate} isNewYear={isNewYear} onComplete={handleComplete} />
      )}

      {/* Global Fireworks Overlay */}
      {isNewYear && <Fireworks active={true} mode={mode} />}

      {/* UI Overlay */}
      <div className="absolute top-6 right-6 flex items-center gap-4 z-50">
        <ModeToggle mode={mode} setMode={switchMode} />
        <Controls 
          muted={muted} 
          setMuted={setMuted} 
          isFullscreen={isFullscreen} 
          toggleFullscreen={toggleFullscreen} 
        />
      </div>

      {/* Footer Branding */}
      <div className={`absolute bottom-4 w-full text-center text-xs opacity-50 z-40 ${mode === 'f1' ? 'text-zinc-500' : 'text-white/50'}`}>
        GET READY FOR 2026
      </div>

    </div>
  );
};

export default App;
