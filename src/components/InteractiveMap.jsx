import React, { useState } from 'react';
import { MapPin, Phone, Clock, Navigation, CheckCircle2, Layers, Thermometer, ShieldCheck } from 'lucide-react';

export const InteractiveMap = ({ bloodBanks = [], selectedGroup = 'O+', onSelectBank }) => {
  const [selectedPin, setSelectedPin] = useState(bloodBanks[0] || null);

  const getMapPosition = (lat, lng) => {
    const minLat = 10.0;
    const maxLat = 31.0;
    const minLng = 72.0;
    const maxLng = 89.0;

    const x = ((lng - minLng) / (maxLng - minLng)) * 100;
    const y = ((maxLat - lat) / (maxLat - minLat)) * 100;

    return {
      left: `${Math.max(10, Math.min(90, x))}%`,
      top: `${Math.max(10, Math.min(90, y))}%`
    };
  };

  return (
    <div className="relative w-full h-[540px] bg-obsidian-900 rounded-3xl overflow-hidden shadow-2xl border border-obsidian-700">
      {/* Background Radar Grid & Coordinates Mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:28px_28px] opacity-60"></div>

      {/* Radar telemetry concentric circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full border border-rose-500/10 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full border border-cyan-500/10 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160px] h-[160px] rounded-full border border-rose-500/20 pointer-events-none"></div>

      {/* Top Telemetry Header */}
      <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-obsidian-850/95 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-slate-700 text-xs text-white shadow-lg">
        <Layers className="w-4 h-4 text-rose-400" />
        <span className="font-semibold">{bloodBanks.length} Accredited Facilities Active</span>
        <span className="text-slate-400 font-mono">| Phenotype: <strong className="text-rose-400">{selectedGroup}</strong></span>
      </div>

      {/* Facility Pin Markers */}
      <div className="absolute inset-0 z-10 p-6 pointer-events-none">
        {bloodBanks.map((bank) => {
          const pos = getMapPosition(bank.coordinates.lat, bank.coordinates.lng);
          const isSelected = selectedPin?.id === bank.id;
          const units = bank.stock[selectedGroup] ?? 0;
          const hasStock = units > 0;

          return (
            <div
              key={bank.id}
              style={{ left: pos.left, top: pos.top }}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer group"
              onClick={() => {
                setSelectedPin(bank);
                if (onSelectBank) onSelectBank(bank);
              }}
            >
              <div className="relative flex flex-col items-center">
                {isSelected && (
                  <span className="absolute -inset-2.5 rounded-full bg-rose-500/30 animate-radar-ping"></span>
                )}

                <div
                  className={`w-9 h-9 rounded-2xl flex items-center justify-center font-bold text-xs shadow-lg transition-transform duration-200 transform group-hover:scale-125 ${
                    isSelected
                      ? 'bg-raktara-700 text-white ring-4 ring-rose-400/40 scale-110 shadow-glow-ruby'
                      : hasStock
                      ? 'bg-obsidian-850 text-white border-2 border-emerald-400 hover:bg-slate-800'
                      : 'bg-obsidian-850 text-slate-400 border border-slate-600'
                  }`}
                >
                  <MapPin className="w-4 h-4 text-current" />
                </div>

                <span className={`mt-1 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold shadow-md ${
                  hasStock ? 'bg-emerald-500 text-slate-950' : 'bg-rose-600 text-white'
                }`}>
                  {units}u
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Facility Details Card */}
      {selectedPin && (
        <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-96 z-30 bg-white rounded-3xl shadow-2xl border border-slate-200 p-5 animate-in fade-in slide-in-from-bottom-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-800">
                  {selectedPin.tier}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Accredited
                </span>
              </div>
              <h4 className="font-black text-sm text-slate-900 mt-1.5 leading-snug">
                {selectedPin.name}
              </h4>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {selectedPin.campus}, {selectedPin.city}
              </p>
            </div>
          </div>

          {/* Real-time Inventory Snapshot */}
          <div className="mt-3 p-3 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600 font-semibold">
                <strong>{selectedGroup}</strong> Reserve Stock:
              </span>
              <span className="font-mono font-black text-raktara-700 text-sm">
                {selectedPin.stock[selectedGroup] ?? 0} Units
              </span>
            </div>

            <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-200/60">
              <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                <Thermometer className="w-3.5 h-3.5" />
                <span>Cold Chain: {selectedPin.coldChainTemp}</span>
              </span>
              <span className="text-slate-400 font-mono">{selectedPin.lastUpdated}</span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="mt-3 flex items-center gap-2">
            <a
              href={`tel:${selectedPin.helpline}`}
              className="flex-1 py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-rose-400" />
              <span>Contact Switchboard</span>
            </a>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(selectedPin.name + ' ' + selectedPin.campus)}`}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
              title="Open Campus Route"
            >
              <Navigation className="w-4 h-4 text-slate-600" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
