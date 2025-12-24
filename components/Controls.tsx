import React from 'react';
import { Volume2, VolumeX, Maximize, Minimize } from 'lucide-react';
import { soundManager } from '../utils/SoundManager';

interface ControlsProps {
  muted: boolean;
  setMuted: (m: boolean) => void;
  isFullscreen: boolean;
  toggleFullscreen: () => void;
}

const Controls: React.FC<ControlsProps> = ({ muted, setMuted, isFullscreen, toggleFullscreen }) => {
  const handleMute = () => {
    const newVal = !muted;
    setMuted(newVal);
    soundManager.setMute(newVal);
    soundManager.playClick();
  };

  return (
    <div className="flex gap-2">
      <button 
        onClick={handleMute}
        className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors"
      >
        {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </button>
      <button 
        onClick={toggleFullscreen}
        className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors hidden sm:block"
      >
        {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
      </button>
    </div>
  );
};

export default Controls;
