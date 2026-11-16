import React from 'react';
import { Mic, Radio } from 'lucide-react';

export const VoiceFloatingButton = ({ onClick }) => {
  return (
    <div className="fixed bottom-6 right-6 z-40 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <button
        onClick={onClick}
        className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-raktara-950 via-raktara-900 to-obsidian-900 text-white shadow-2xl hover:shadow-glow-ruby border border-rose-500/30 transition-all transform hover:scale-105 active:scale-95"
        title="Open Voice Triage & Dictation (RAKTARA Dhwani)"
      >
        {/* Pulsing indicator ring */}
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-rose-500"></span>
        </span>

        <div className="w-8 h-8 rounded-full bg-raktara-700 group-hover:bg-raktara-600 flex items-center justify-center text-white shadow-inner transition-colors">
          <Mic className="w-4 h-4 animate-pulse" />
        </div>

        <div className="text-left pr-1 hidden sm:block">
          <div className="text-[10px] font-mono text-rose-300 leading-none flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            VOICE TRIAGE
          </div>
          <div className="text-xs font-black text-white leading-tight mt-0.5">
            आवाज़ सहायता
          </div>
        </div>
      </button>
    </div>
  );
};
