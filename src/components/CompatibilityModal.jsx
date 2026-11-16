import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, XCircle, Info, Layers, Activity, AlertCircle } from 'lucide-react';
import { BLOOD_COMPATIBILITY } from '../data/compatibilityData';
import { BLOOD_GROUPS } from '../data/statesAndDistricts';

export const CompatibilityModal = ({ isOpen, onClose, initialGroup = 'O+' }) => {
  const [selectedGroup, setSelectedGroup] = useState(initialGroup || 'O+');
  const [componentType, setComponentType] = useState('redCells'); // 'redCells' or 'plasma'
  const [direction, setDirection] = useState('canDonateTo'); // 'canDonateTo' or 'canReceiveFrom'

  if (!isOpen) return null;

  const currentData = BLOOD_COMPATIBILITY[selectedGroup] || BLOOD_COMPATIBILITY['O+'];
  const activeMatrix = currentData[componentType];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian-900/70 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-slate-900 to-obsidian-900 text-white border-b border-obsidian-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center justify-center">
              <Activity className="w-5 h-5 text-rose-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase bg-rose-500/30 text-rose-200 px-2 py-0.5 rounded-full border border-rose-500/40">
                  ABO & Rh(D) Engine
                </span>
                <span className="text-xs text-slate-300">Immunohematology</span>
              </div>
              <h3 className="text-lg font-black tracking-tight text-white mt-0.5">
                Clinical Antigen Cross-Match Engine
              </h3>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-full hover:bg-obsidian-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[78vh] overflow-y-auto">
          
          {/* Blood group selection pills */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Select Patient / Donor Phenotype
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {BLOOD_GROUPS.map((bg) => (
                <button
                  key={bg}
                  onClick={() => setSelectedGroup(bg)}
                  className={`py-2.5 rounded-2xl font-black text-sm transition-all border ${
                    selectedGroup === bg
                      ? 'bg-raktara-700 text-white border-raktara-700 shadow-md shadow-rose-900/25 scale-105'
                      : 'bg-slate-50 hover:bg-rose-50 text-slate-700 border-slate-200 hover:border-rose-300'
                  }`}
                >
                  {bg}
                </button>
              ))}
            </div>
          </div>

          {/* Biological Surface Antigens Info Box */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">RBC Surface Antigens:</span>
              <strong className="text-slate-900 text-sm">{currentData.antigens}</strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Plasma Antibodies:</span>
              <strong className="text-rose-700 text-sm">{currentData.antibodies}</strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Clinical Role:</span>
              <span className="inline-block px-2 py-0.5 rounded-md bg-rose-100 text-rose-900 font-semibold text-[11px] mt-0.5">
                {activeMatrix.badge}
              </span>
            </div>
          </div>

          {/* Component Switcher (Red Blood Cells vs Plasma) */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Transfusion Component Focus
            </label>
            <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-2xl">
              <button
                onClick={() => setComponentType('redCells')}
                className={`py-2 px-3 text-xs font-bold rounded-xl transition-all ${
                  componentType === 'redCells'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Packed Red Cells (PRBC / Whole Blood)
              </button>
              <button
                onClick={() => setComponentType('plasma')}
                className={`py-2 px-3 text-xs font-bold rounded-xl transition-all ${
                  componentType === 'plasma'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Fresh Frozen Plasma (FFP / Cryo)
              </button>
            </div>
          </div>

          {/* Direction Switcher */}
          <div className="flex bg-slate-100 p-1 rounded-2xl">
            <button
              onClick={() => setDirection('canDonateTo')}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                direction === 'canDonateTo'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Who {selectedGroup} Can Donate To
            </button>
            <button
              onClick={() => setDirection('canReceiveFrom')}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                direction === 'canReceiveFrom'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Who {selectedGroup} Can Receive From
            </button>
          </div>

          {/* Compatibility Grid */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              {direction === 'canDonateTo'
                ? `Compatible Recipients for ${selectedGroup} ${componentType === 'redCells' ? 'Red Cells' : 'Plasma'}`
                : `Compatible Donors for ${selectedGroup} ${componentType === 'redCells' ? 'Red Cells' : 'Plasma'}`}
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {BLOOD_GROUPS.map((target) => {
                const matches = activeMatrix[direction].includes(target);

                return (
                  <div
                    key={target}
                    className={`p-3 rounded-2xl border flex items-center justify-between transition-all ${
                      matches
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950 font-bold shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-400 opacity-50'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="text-base font-black">{target}</span>
                      {target === selectedGroup && (
                        <span className="text-[10px] bg-slate-200 px-1.5 rounded font-mono text-slate-700">Self</span>
                      )}
                    </div>
                    {matches ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    ) : (
                      <XCircle className="w-5 h-5 text-slate-300" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Clinical Note */}
          <div className="p-3.5 rounded-2xl bg-rose-50/70 border border-rose-200 text-xs text-slate-700 flex items-start gap-2.5 leading-relaxed">
            <Info className="w-4 h-4 text-raktara-700 shrink-0 mt-0.5" />
            <div>
              <strong>Transfusion Rule:</strong> {activeMatrix.clinicalRule}
              {componentType === 'plasma' && (
                <div className="mt-1 text-[11px] text-slate-600">
                  <em>Note on Plasma Inversion:</em> Red cell donors carry antigens; plasma donors carry antibodies. Type AB is universal for plasma transfusions because AB plasma contains no anti-A or anti-B isohemagglutinins.
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-semibold text-xs hover:bg-slate-800 transition-colors"
          >
            Close Engine
          </button>
        </div>
      </div>
    </div>
  );
};
