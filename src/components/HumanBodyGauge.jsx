import React from 'react';
import { ShieldCheck, AlertCircle, Heart, Activity } from 'lucide-react';

export const HumanBodyGauge = ({ percentage = 0, isEligible = true, totalAnswered = 0, totalQuestions = 9 }) => {
  const fillHeight = Math.max(0, Math.min(100, percentage));
  const clipY = 100 - fillHeight;

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-gradient-to-b from-slate-50 via-white to-rose-50/20 rounded-3xl border border-slate-200 shadow-glass">
      
      {/* Visual Silhouette SVG Container */}
      <div className="relative w-48 h-80 flex items-center justify-center">
        
        <svg
          viewBox="0 0 100 160"
          className="w-full h-full drop-shadow-lg"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Dynamic liquid clipping height */}
            <clipPath id="raktara-body-fill">
              <rect x="0" y={clipY * 1.6} width="100" height="160" />
            </clipPath>

            {/* Deep Ruby Blood Gradient */}
            <linearGradient id="raktara-blood-flow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="50%" stopColor="#be123c" />
              <stop offset="100%" stopColor="#881337" />
            </linearGradient>

            {/* Neutral Clinical Silhouette Background */}
            <linearGradient id="raktara-empty-vessel" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
          </defs>

          {/* Background Skeleton Path */}
          <g>
            <circle cx="50" cy="18" r="11" fill="url(#raktara-empty-vessel)" stroke="#cbd5e1" strokeWidth="1.5" />
            <path
              d="M 45 30 
                 L 43 35 
                 L 26 42 
                 C 22 44 20 48 21 53 
                 L 26 84 
                 C 27 88 31 90 34 88 
                 L 35 87 
                 L 35 60 
                 L 38 60 
                 L 38 100 
                 L 42 150 
                 C 42 153 45 155 48 155 
                 C 51 155 53 153 53 150 
                 L 50 105 
                 L 50 105 
                 L 47 150 
                 C 47 153 50 155 52 155 
                 C 55 155 58 153 58 150 
                 L 62 100 
                 L 62 60 
                 L 65 60 
                 L 65 87 
                 C 68 90 73 88 74 84 
                 L 79 53 
                 C 80 48 78 44 74 42 
                 L 57 35 
                 L 55 30 Z"
              fill="url(#raktara-empty-vessel)"
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />
          </g>

          {/* Filled Fluid Silhouette (Dynamically clipped) */}
          <g clipPath="url(#raktara-body-fill)">
            <circle cx="50" cy="18" r="11" fill="url(#raktara-blood-flow)" />
            <path
              d="M 45 30 
                 L 43 35 
                 L 26 42 
                 C 22 44 20 48 21 53 
                 L 26 84 
                 C 27 88 31 90 34 88 
                 L 35 87 
                 L 35 60 
                 L 38 60 
                 L 38 100 
                 L 42 150 
                 C 42 153 45 155 48 155 
                 C 51 155 53 153 53 150 
                 L 50 105 
                 L 50 105 
                 L 47 150 
                 C 47 153 50 155 52 155 
                 C 55 155 58 153 58 150 
                 L 62 100 
                 L 62 60 
                 L 65 60 
                 L 65 87 
                 C 68 90 73 88 74 84 
                 L 79 53 
                 C 80 48 78 44 74 42 
                 L 57 35 
                 L 55 30 Z"
              fill="url(#raktara-blood-flow)"
            />

            {/* Glowing Heart Sensor */}
            <circle cx="50" cy="48" r="4.5" fill="#ffffff" opacity="0.85" className="animate-ping" />
            <circle cx="50" cy="48" r="3" fill="#ffffff" />
          </g>

          {/* Level Markers on right side */}
          <line x1="88" y1="35" x2="95" y2="35" stroke="#94a3b8" strokeWidth="1" strokeDasharray="1 1" />
          <text x="96" y="38" fontSize="7" fill="#64748b" fontFamily="monospace">100%</text>

          <line x1="88" y1="88" x2="95" y2="88" stroke="#94a3b8" strokeWidth="1" strokeDasharray="1 1" />
          <text x="96" y="91" fontSize="7" fill="#64748b" fontFamily="monospace">50%</text>

          <line x1="88" y1="145" x2="95" y2="145" stroke="#94a3b8" strokeWidth="1" strokeDasharray="1 1" />
          <text x="96" y="148" fontSize="7" fill="#64748b" fontFamily="monospace">0%</text>
        </svg>

        {/* Floating Heart Telemetry Badge */}
        <div className="absolute top-2 left-2 flex items-center gap-1 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full shadow-sm border border-slate-200 text-xs font-mono font-bold text-raktara-700">
          <Heart className="w-3.5 h-3.5 fill-raktara-700" />
          <span>{fillHeight}%</span>
        </div>
      </div>

      {/* Numerical Telemetry Metrics */}
      <div className="mt-4 text-center">
        <div className="text-3xl font-black text-slate-900 tracking-tight font-mono">
          {percentage}%
        </div>
        <div className="text-xs font-semibold text-slate-500 mt-0.5">
          Readiness Calibration ({totalAnswered}/{totalQuestions} Answered)
        </div>

        <div className="mt-3">
          {isEligible ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 shadow-sm">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> Clinically Qualified
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 shadow-sm">
              <AlertCircle className="w-4 h-4 text-amber-600" /> Temporary Deferral Protocol
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
