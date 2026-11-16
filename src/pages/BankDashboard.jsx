import React, { useState } from 'react';
import { 
  Building2, 
  Droplet, 
  ShieldCheck, 
  Plus, 
  Minus, 
  Send, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Phone,
  RefreshCw,
  Thermometer,
  Layers,
  Activity,
  ArrowRight,
  Truck,
  ExternalLink,
  Flame,
  Radio,
  Sliders
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { BLOOD_GROUPS, BLOOD_COMPONENTS } from '../data/statesAndDistricts';

export const BankDashboard = ({ setCurrentView, onOpenEmergencyModal, onOpenTracker }) => {
  const { currentUser, bloodBanks, updateBankStock, emergencyRequests, advanceRequestStage } = useAuth();
  const [selectedComponent, setSelectedComponent] = useState('PRBC');
  const [saveSuccessToast, setSaveSuccessToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('Inventory synced to RAKTARA National Grid');

  if (!currentUser) {
    return (
      <div className="max-w-md mx-auto py-20 px-4 text-center space-y-4">
        <div className="w-16 h-16 rounded-3xl bg-rose-50 text-raktara-700 mx-auto flex items-center justify-center border border-rose-200">
          <Building2 className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Hospital EHR Console Access Required</h2>
        <p className="text-xs text-slate-500 leading-relaxed">
          Sign in with authorized Hospital Administrator or Blood Transfusion Center credentials to operate cold-chain storage and inventory allocation.
        </p>
        <button
          onClick={() => setCurrentView('login')}
          className="px-6 py-3 rounded-2xl bg-raktara-700 hover:bg-raktara-800 text-white font-bold text-xs shadow-lg shadow-rose-900/20 transition-all"
        >
          Proceed to Clinical Login &rarr;
        </button>
      </div>
    );
  }

  // Active facility resolution
  const bankId = currentUser.bankId || 'bb-del-01';
  const currentBank = bloodBanks.find(b => b.id === bankId) || bloodBanks[0];

  // Components list
  const COMPONENT_OPTIONS = [
    { key: 'PRBC', label: 'Packed Red Blood Cells (PRBC)', temp: '2°C to 6°C', life: '42 Days' },
    { key: 'SDP Platelets', label: 'Single Donor Platelets (SDP)', temp: '20°C to 24°C', life: '5 Days (Agitated)' },
    { key: 'FFP', label: 'Fresh Frozen Plasma (FFP)', temp: '-30°C Frozen', life: '1 Year' },
    { key: 'CRYO', label: 'Cryoprecipitate (CRYO)', temp: '-30°C Frozen', life: '1 Year' },
    { key: 'Whole Blood', label: 'Whole Blood (WB)', temp: '2°C to 6°C', life: '35 Days' }
  ];

  // Current component stock mapping
  const componentStockMap = currentBank.componentStock?.[selectedComponent] || currentBank.stock;

  const triggerToast = (msg) => {
    setToastMessage(msg || 'Inventory updated & synced to RAKTARA National Grid');
    setSaveSuccessToast(true);
    setTimeout(() => setSaveSuccessToast(false), 2600);
  };

  const handleStockIncrement = (group, delta) => {
    const current = componentStockMap[group] ?? currentBank.stock[group] ?? 0;
    const nextVal = Math.max(0, current + delta);
    updateBankStock(currentBank.id, group, nextVal, selectedComponent);
    triggerToast(`Adjusted ${selectedComponent} (${group}) to ${nextVal} units`);
  };

  const handleStockDirectChange = (group, val) => {
    const num = Math.max(0, parseInt(val, 10) || 0);
    updateBankStock(currentBank.id, group, num, selectedComponent);
    triggerToast(`Updated ${selectedComponent} (${group}) to ${num} units`);
  };

  const calculateTotalUnits = (stockObj) => {
    if (!stockObj) return 0;
    return Object.values(stockObj).reduce((a, b) => a + (Number(b) || 0), 0);
  };

  const activeRequisitions = emergencyRequests || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Toast Notification */}
      {saveSuccessToast && (
        <div className="fixed top-24 right-6 z-50 bg-obsidian-900 text-white px-5 py-3 rounded-2xl shadow-2xl border border-obsidian-800 flex items-center gap-2.5 text-xs font-bold animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Banner / Clinical Center Identity */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-slate-100">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-raktara-50 text-raktara-800 border border-raktara-200 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-raktara-700" />
                <span>{currentBank.tier || 'National Transfusion Center'}</span>
              </span>
              <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-slate-100 text-slate-700 font-semibold">
                Lic: {currentBank.licenseNo || 'DL-NBTS-2024-0019'}
              </span>
              <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> NABH Accredited
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {currentBank.name}
            </h1>
            <p className="text-xs text-slate-500 flex items-center gap-2">
              <span>{currentBank.address || currentBank.campus}, {currentBank.city}</span>
              <span>•</span>
              <span className="font-mono text-raktara-700 font-semibold">Emergency Switchboard: {currentBank.helpline}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => {
                if (onOpenEmergencyModal) onOpenEmergencyModal();
              }}
              className="px-4 py-2.5 rounded-xl bg-raktara-700 hover:bg-raktara-800 text-white font-bold text-xs shadow-md shadow-rose-900/20 flex items-center gap-1.5 transition-all"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Launch Emergency Requisition</span>
            </button>

            <button
              onClick={() => setCurrentView('directory')}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-sm flex items-center gap-1.5 transition-all"
            >
              <span>Public Directory</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Live Telemetry Health Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Cold-Chain Temperature</div>
            <div className="text-base font-black text-emerald-700 mt-1 flex items-center gap-1.5">
              <Thermometer className="w-4 h-4 text-emerald-500" />
              <span>{currentBank.coldChainTemp || '2.8°C'}</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5">Optimal Chiller Band (2-6°C)</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Apheresis Suites</div>
            <div className="text-base font-black text-slate-900 mt-1 flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-raktara-700" />
              <span>{currentBank.apheresisSuites || 3} Active Units</span>
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5">SDP / Plasma Separation Ready</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Rapid Dispatch Radius</div>
            <div className="text-base font-black text-slate-900 mt-1 flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-blue-600" />
              <span>{currentBank.transitRadiusKm || 25} km Coverage</span>
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5">Cold-Box Couriers on Standby</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">National Grid Sync</div>
            <div className="text-base font-black text-emerald-700 mt-1 flex items-center gap-1.5">
              <Radio className="w-4 h-4 text-emerald-500 animate-pulse" />
              <span>Live Synchronized</span>
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5">Updated: {currentBank.lastUpdated || 'Just now'}</div>
          </div>
        </div>
      </div>

      {/* Main Grid: Inventory Management & Emergency Requisition Pipeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left 8 Cols: Component-Level Inventory Controller */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-lg font-black text-slate-900 tracking-tight">Component-Level Inventory Controls</h2>
              <p className="text-xs text-slate-500">
                Adjust reserve units for specific blood derivatives. Synchronizes in real time across the RAKTARA network.
              </p>
            </div>

            <div className="text-right">
              <span className="text-xs font-mono font-bold text-slate-400">
                Current Component Reserve: <strong className="text-slate-900 text-sm">{calculateTotalUnits(componentStockMap)} units</strong>
              </span>
            </div>
          </div>

          {/* Component Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {COMPONENT_OPTIONS.map((c) => {
              const isActive = selectedComponent === c.key;
              return (
                <button
                  key={c.key}
                  onClick={() => setSelectedComponent(c.key)}
                  className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition-all shrink-0 flex items-center gap-2 ${
                    isActive
                      ? 'bg-raktara-950 text-white shadow-md'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <Layers className={`w-3.5 h-3.5 ${isActive ? 'text-rose-400' : 'text-slate-400'}`} />
                  <span>{c.key}</span>
                </button>
              );
            })}
          </div>

          {/* Component Profile Specs Banner */}
          {(() => {
            const activeProfile = COMPONENT_OPTIONS.find(c => c.key === selectedComponent);
            return (
              <div className="p-3.5 rounded-2xl bg-rose-50/50 border border-rose-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 text-slate-700">
                  <span className="font-bold text-raktara-900">{activeProfile.label}</span>
                </div>
                <div className="flex items-center gap-4 text-slate-500 font-mono text-[11px]">
                  <span>Storage: <strong className="text-slate-800">{activeProfile.temp}</strong></span>
                  <span>Shelf Life: <strong className="text-slate-800">{activeProfile.life}</strong></span>
                </div>
              </div>
            );
          })()}

          {/* 8-Group Interactive Stock Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {BLOOD_GROUPS.map((bg) => {
              const count = componentStockMap[bg] ?? 0;
              const isCriticallyLow = count < 4;
              const isAdequate = count >= 10;

              return (
                <div
                  key={bg}
                  className={`p-4 rounded-2xl border transition-all ${
                    isCriticallyLow 
                      ? 'bg-rose-50/60 border-rose-200' 
                      : isAdequate 
                      ? 'bg-emerald-50/30 border-emerald-200/80' 
                      : 'bg-slate-50 border-slate-200/80'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-slate-900 tracking-tight font-display">{bg}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isCriticallyLow
                        ? 'bg-rose-200 text-rose-900'
                        : isAdequate
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-900'
                    }`}>
                      {isCriticallyLow ? 'Critical Low' : isAdequate ? 'Sufficient' : 'Moderate'}
                    </span>
                  </div>

                  <div className="my-3 flex items-center justify-center gap-2.5">
                    <button
                      onClick={() => handleStockIncrement(bg, -1)}
                      className="w-8 h-8 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-rose-50 hover:text-raktara-700 font-bold flex items-center justify-center transition-colors shadow-sm"
                      title="Dispense 1 Unit"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>

                    <input
                      type="number"
                      min={0}
                      value={count}
                      onChange={(e) => handleStockDirectChange(bg, e.target.value)}
                      className="w-16 py-1 text-center font-black text-xl text-raktara-700 bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500/30 rounded-xl"
                    />

                    <button
                      onClick={() => handleStockIncrement(bg, 1)}
                      className="w-8 h-8 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 font-bold flex items-center justify-center transition-colors shadow-sm"
                      title="Add 1 Unit"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Stock level mini bar */}
                  <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden my-2">
                    <div 
                      className={`h-full transition-all duration-300 ${
                        isCriticallyLow ? 'bg-rose-500' : isAdequate ? 'bg-emerald-500' : 'bg-amber-500'
                      }`}
                      style={{ width: `${Math.min(100, (count / 20) * 100)}%` }}
                    ></div>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-400 font-medium">
                    <span>Target: 20u</span>
                    <button
                      onClick={() => handleStockIncrement(bg, 5)}
                      className="text-raktara-700 hover:underline font-bold"
                    >
                      +5 Restock
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Verification timestamp and audit sync */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-600">
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-slate-400" />
              <span>Automated Cold-Chain Telemetry Ping: <strong>Every 15 Minutes</strong></span>
            </span>
            <button
              onClick={() => triggerToast('Real-time database refresh complete')}
              className="text-xs font-bold text-raktara-700 hover:underline flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Sync Remote Cache
            </button>
          </div>

        </div>

        {/* Right 4 Cols: Emergency Requisitions & Dispatch Queue */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-rose-100 text-raktara-700">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-black text-slate-900 text-sm">Emergency Requisitions</h3>
                  <p className="text-[11px] text-slate-500">Live ICU / ER trauma dispatch grid</p>
                </div>
              </div>
              <span className="text-[10px] font-mono font-bold bg-rose-50 text-raktara-800 px-2 py-0.5 rounded-full border border-rose-200">
                {activeRequisitions.length} Active
              </span>
            </div>

            <div className="space-y-3">
              {activeRequisitions.map((req) => (
                <div
                  key={req.id}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-bold text-slate-900 flex items-center gap-1.5">
                        <span>{req.patientIdentifier || req.patientName}</span>
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">{req.hospital}</div>
                    </div>
                    <span className="font-black text-raktara-800 bg-rose-100 px-2 py-0.5 rounded text-[11px] shrink-0">
                      {req.bloodGroup} ({req.units}u)
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-mono text-slate-500">{req.trackingCode}</span>
                    <span className="font-bold text-rose-700">{req.urgency}</span>
                  </div>

                  {/* Stage Progress Bar (1 to 5) */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                      <span>Stage {req.stage || 1} / 5</span>
                      <span className="text-slate-700 font-bold">{req.status}</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                      <div 
                        className="bg-raktara-700 h-full transition-all duration-300"
                        style={{ width: `${((req.stage || 1) / 5) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Dispatch Action Buttons */}
                  <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-2">
                    <button
                      onClick={() => {
                        if (onOpenTracker) onOpenTracker(req.id);
                      }}
                      className="text-[11px] font-bold text-raktara-700 hover:underline flex items-center gap-1"
                    >
                      <span>Track Timeline</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>

                    <button
                      onClick={() => {
                        advanceRequestStage(req.id);
                        triggerToast(`Advanced ${req.trackingCode} to next dispatch stage`);
                      }}
                      disabled={(req.stage || 1) >= 5}
                      className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-[11px] transition-colors disabled:opacity-40"
                    >
                      {(req.stage || 1) >= 5 ? 'Delivered' : 'Advance Stage &rarr;'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cold-Chain Telemetry & Sensors Console */}
          <div className="bg-obsidian-900 text-white rounded-3xl p-6 shadow-xl space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-obsidian-800 pb-3">
              <h4 className="font-bold text-white text-sm flex items-center gap-2">
                <Thermometer className="w-4 h-4 text-emerald-400" />
                <span>Cold-Chain Telemetry Unit</span>
              </h4>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-800">
                Sensors Normal
              </span>
            </div>

            <div className="space-y-2.5 text-slate-300">
              <div className="flex justify-between items-center py-1 border-b border-obsidian-800">
                <span>PRBC Chiller Unit A:</span>
                <strong className="text-emerald-400 font-mono">2.8°C (Optimal)</strong>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-obsidian-800">
                <span>Platelet Agitator Flatbed:</span>
                <strong className="text-emerald-400 font-mono">22.1°C (Oscillating)</strong>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-obsidian-800">
                <span>FFP Plasma Deep Freezer:</span>
                <strong className="text-emerald-400 font-mono">-31.4°C (Solid)</strong>
              </div>
              <div className="flex justify-between items-center py-1">
                <span>Auxiliary Generator & UPS:</span>
                <strong className="text-white font-mono">100% Ready (Grid Connected)</strong>
              </div>
            </div>

            <div className="pt-2 border-t border-obsidian-800 text-[10px] text-slate-400 flex items-center justify-between">
              <span>National Disaster Cold Grid</span>
              <span className="text-emerald-400 font-mono">Telemetry OK</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
