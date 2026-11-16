import React from 'react';
import { 
  X, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Navigation, 
  ShieldCheck, 
  Thermometer, 
  Truck, 
  Activity, 
  AlertTriangle,
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const DispatchTrackerModal = ({ isOpen, onClose, requisitionId }) => {
  const { emergencyRequests, advanceRequestStage } = useAuth();

  if (!isOpen) return null;

  const req = emergencyRequests.find(r => r.id === requisitionId) || emergencyRequests[0];
  if (!req) return null;

  const currentStage = req.stage || 1;

  const STAGES = [
    { num: 1, title: "Triage Requisition Logged", desc: "Clinical urgency & unit cross-match parameters recorded by ICU." },
    { num: 2, title: "Accredited Center Allocated", desc: "Component reserves earmarked at regional blood facility." },
    { num: 3, title: "Certified Donors Alerted", desc: "Nearby voluntary donors with matching phenotype notified." },
    { num: 4, title: "Cold-Chain Transit En Route", desc: "Transport courier active with continuous temperature monitoring." },
    { num: 5, title: "Delivered & Transfusion Ready", desc: "Component received and verified at hospital trauma bay." }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian-900/70 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-obsidian-900 text-white p-6 border-b border-obsidian-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-raktara-700 text-white flex items-center justify-center shadow-md">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase bg-raktara-900 text-rose-300 px-2 py-0.5 rounded-full border border-rose-800">
                  {req.trackingCode || 'RAKTARA-EMG-LIVE'}
                </span>
                <span className="text-xs text-emerald-400 font-mono flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Active Telemetry
                </span>
              </div>
              <h3 className="text-lg font-black tracking-tight text-white mt-0.5">
                Live Requisition & Dispatch Timeline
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

        {/* Content Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          
          {/* Quick Metrics Banner */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 text-center">
              <div className="text-[10px] font-bold text-slate-500 uppercase">Blood Group</div>
              <div className="text-xl font-black text-raktara-700 mt-0.5">{req.bloodGroup}</div>
              <div className="text-[10px] text-slate-400">{req.units} Units Needed</div>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 text-center">
              <div className="text-[10px] font-bold text-slate-500 uppercase">Component</div>
              <div className="text-xs font-bold text-slate-900 mt-1 truncate">{req.component || 'PRBC'}</div>
              <div className="text-[10px] text-slate-400">Cold Stored</div>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 text-center">
              <div className="text-[10px] font-bold text-slate-500 uppercase">Cold-Chain Temp</div>
              <div className="text-xs font-bold text-emerald-600 mt-1 flex items-center justify-center gap-1">
                <Thermometer className="w-3.5 h-3.5" />
                <span>{req.transitTemp || '2.8°C'}</span>
              </div>
              <div className="text-[10px] text-emerald-700">Compliance OK</div>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 text-center">
              <div className="text-[10px] font-bold text-slate-500 uppercase">Priority</div>
              <div className="text-xs font-black text-rose-700 mt-1 truncate">{req.urgency}</div>
              <div className="text-[10px] text-slate-400">{req.timestamp}</div>
            </div>
          </div>

          {/* Hospital & Case Details */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs text-slate-600">
            <div className="flex justify-between">
              <span className="text-slate-400">Patient Identifier:</span>
              <strong className="text-slate-900">{req.patientIdentifier}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Receiving Campus:</span>
              <strong className="text-slate-900">{req.hospital}, {req.city}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Current Status:</span>
              <strong className="text-raktara-700">{req.status}</strong>
            </div>
          </div>

          {/* 5-Stage Stepper Progress Tracker */}
          <div className="space-y-4 pt-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Chain-of-Custody Progression ({currentStage} of 5 Completed)
            </h4>

            <div className="space-y-4">
              {STAGES.map((s) => {
                const isPassed = currentStage > s.num;
                const isCurrent = currentStage === s.num;

                return (
                  <div key={s.num} className="flex items-start gap-3.5">
                    <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center font-bold text-xs transition-all ${
                      isPassed
                        ? 'bg-emerald-500 text-white shadow-sm'
                        : isCurrent
                        ? 'bg-raktara-700 text-white ring-4 ring-rose-100 shadow-md animate-pulse'
                        : 'bg-slate-100 text-slate-400 border border-slate-200'
                    }`}>
                      {isPassed ? <CheckCircle2 className="w-4 h-4" /> : s.num}
                    </div>

                    <div className="flex-1 pb-3 border-b border-slate-100">
                      <div className="flex items-center justify-between">
                        <span className={`text-xs font-bold ${
                          isCurrent ? 'text-raktara-700' : isPassed ? 'text-slate-900' : 'text-slate-400'
                        }`}>
                          {s.title}
                        </span>
                        {isCurrent && (
                          <span className="text-[10px] font-mono bg-rose-50 text-rose-800 px-2 py-0.5 rounded-full font-bold">
                            CURRENT STAGE
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Simulation Stage Controller */}
          <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="text-xs text-slate-700">
              <strong>Simulate Telemetry Update:</strong> Advance this requisition to the next dispatch checkpoint.
            </div>
            <button
              onClick={() => advanceRequestStage(req.id)}
              disabled={currentStage >= 5}
              className="px-4 py-2 rounded-xl bg-raktara-700 hover:bg-raktara-800 text-white font-bold text-xs flex items-center gap-1.5 transition-all disabled:opacity-50 disabled:pointer-events-none shrink-0"
            >
              <span>{currentStage >= 5 ? 'Fully Delivered' : 'Advance Next Stage'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[11px] text-slate-500 font-mono">
            Relay Switchboard: 1800-RAKTARA-RELAY
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-semibold text-xs hover:bg-slate-800 transition-colors"
          >
            Close Tracker
          </button>
        </div>
      </div>
    </div>
  );
};
