import React from 'react';
import { AppMode } from '../types';

interface ModeToggleProps {
  mode: AppMode;
  setMode: (m: AppMode) => void;
}

const ModeToggle: React.FC<ModeToggleProps> = ({ mode, setMode }) => {
  return (
    <div className="flex bg-black/40 backdrop-blur-md p-1 rounded-full border border-white/10">
      <button
        onClick={() => setMode('f1')}
        className={`px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 flex items-center gap-2
          ${mode === 'f1' ? 'bg-red-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}
        `}
      >
        <span>🏎️</span>
        <span className="hidden sm:inline">F1 FAN</span>
      </button>
      <button
        onClick={() => setMode('general')}
        className={`px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 flex items-center gap-2
          ${mode === 'general' ? 'bg-purple-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}
        `}
      >
        <span>🎉</span>
        <span className="hidden sm:inline">EVERYONE</span>
      </button>
    </div>
  );
};

export default ModeToggle;
