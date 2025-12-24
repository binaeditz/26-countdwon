import React, { useState } from 'react';
import { generateFortune } from '../services/geminiService';
import { FortuneResponse } from '../types';
import { Sparkles, Send, Loader2, Quote } from 'lucide-react';

const AIFortune: React.FC = () => {
  const [name, setName] = useState('');
  const [resolution, setResolution] = useState('');
  const [loading, setLoading] = useState(false);
  const [fortune, setFortune] = useState<FortuneResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !resolution) return;

    setLoading(true);
    const result = await generateFortune(name, resolution);
    setFortune(result);
    setLoading(false);
  };

  const handleReset = () => {
    setFortune(null);
    setName('');
    setResolution('');
  };

  return (
    <div className="w-full max-w-md mx-auto z-30 relative mt-12">
      {!fortune ? (
        <div className="bg-black/40 backdrop-blur-md p-8 rounded-2xl border border-purple-500/30 shadow-[0_0_30px_rgba(168,85,247,0.2)]">
          <h2 className="text-2xl font-display font-bold text-white mb-6 flex items-center gap-2">
            <Sparkles className="text-purple-400" />
            AI Oracle 2025
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-purple-200 text-sm mb-1 uppercase tracking-wider">Your Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-black/50 border border-purple-500/30 rounded-lg p-3 text-white focus:outline-none focus:border-purple-400 transition-colors"
                placeholder="Cyber Traveler"
              />
            </div>
            <div>
              <label className="block text-purple-200 text-sm mb-1 uppercase tracking-wider">Resolution</label>
              <textarea
                value={resolution}
                onChange={(e) => setResolution(e.target.value)}
                className="w-full bg-black/50 border border-purple-500/30 rounded-lg p-3 text-white focus:outline-none focus:border-purple-400 transition-colors h-24 resize-none"
                placeholder="I want to learn to fly..."
              />
            </div>
            
            <button
              type="submit"
              disabled={loading || !name || !resolution}
              className={`w-full py-4 rounded-lg font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all
                ${loading 
                  ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white shadow-lg hover:shadow-purple-500/50'
                }`}
            >
              {loading ? <Loader2 className="animate-spin" /> : <><Send size={18} /> Reveal Destiny</>}
            </button>
          </form>
        </div>
      ) : (
        <div className="bg-black/60 backdrop-blur-xl p-8 rounded-2xl border border-cyan-500/40 shadow-[0_0_50px_rgba(6,182,212,0.3)] animate-[fadeIn_0.5s_ease-out]">
            <div className="text-center mb-6">
                <div className="inline-block p-3 rounded-full bg-cyan-900/30 mb-2">
                    <Sparkles className="text-cyan-400 w-8 h-8" />
                </div>
                <h3 className="text-xl text-cyan-200 font-display uppercase tracking-widest">Prediction for {name}</h3>
            </div>

            <div className="relative mb-8">
                <Quote className="absolute -top-2 -left-2 text-cyan-700 w-8 h-8 opacity-50 transform -scale-x-100" />
                <p className="text-white text-lg md:text-xl font-light leading-relaxed text-center px-4 italic">
                    "{fortune.fortune}"
                </p>
                <Quote className="absolute -bottom-2 -right-2 text-cyan-700 w-8 h-8 opacity-50" />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white/5 rounded-xl p-4 text-center border border-white/10">
                    <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Lucky Number</div>
                    <div className="text-3xl font-bold text-yellow-400 font-display">{fortune.luckyNumber}</div>
                </div>
                <div className="bg-white/5 rounded-xl p-4 text-center border border-white/10">
                    <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">2025 Mood</div>
                    <div className="text-xl font-bold text-pink-400 font-display">{fortune.mood}</div>
                </div>
            </div>

            <button
                onClick={handleReset}
                className="w-full py-3 bg-transparent border border-gray-600 text-gray-300 hover:bg-white/10 rounded-lg transition-colors uppercase text-sm tracking-widest"
            >
                Consult Again
            </button>
        </div>
      )}
    </div>
  );
};

export default AIFortune;
