import React, { useState, useEffect } from 'react';
import { ShieldCheck, X, Activity, Sparkles, Terminal } from 'lucide-react';

export const DemoDisclaimer = () => {
  const [showToast, setShowToast] = useState(true);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev <= 0) {
          clearInterval(timer);
          return 0;
        }
        return prev - 2;
      });
    }, 150);

    const autoDismiss = setTimeout(() => {
      setShowToast(false);
    }, 8500);

    return () => {
      clearInterval(timer);
      clearTimeout(autoDismiss);
    };
  }, []);

  return (
    <>
      {/* Top Clinical Strip */}
      <div className="bg-obsidian-900 text-slate-300 text-xs px-4 py-2 border-b border-obsidian-700 flex items-center justify-between">
        <div className="max-w-7xl mx-auto w-full flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              CLINICAL TELEMETRY LIVE
            </span>
            <span className="text-slate-300">
              <strong>RAKTARA Transfusion Grid</strong> • 24x7 Component-Level Inventory & Emergency Dispatch
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-[11px] text-slate-400 font-mono">
            <span>National Transfusion Switchboard: <strong className="text-white">1800-RAKTARA-RELAY</strong></span>
            <span className="text-emerald-400">NABH & ISO-15189 Aligned</span>
          </div>
        </div>
      </div>

      {/* Floating Interactive Toast */}
      {showToast && (
        <aside
          aria-label="Simulation Mode"
          className="fixed bottom-5 right-5 z-50 max-w-sm w-[calc(100vw-2.5rem)] sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden transform transition-all duration-300 animate-in fade-in slide-in-from-bottom-6"
        >
          <div className="p-4 bg-gradient-to-br from-slate-50 via-white to-rose-50/30">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-raktara-900 text-white shadow-md shadow-rose-900/20">
                  <Activity className="w-4 h-4 text-rose-300" />
                </div>
                <div>
                  <h4 className="leading-tight text-slate-900 font-bold text-sm">RAKTARA Interactive Prototype</h4>
                  <p className="text-[11px] text-slate-500 font-medium">Production Clinical Simulation</p>
                </div>
              </div>
              <button
                onClick={() => setShowToast(false)}
                className="text-slate-400 hover:text-slate-700 p-1 rounded-md transition-colors"
                title="Dismiss"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
              Equipped with live component-level inventory (PRBC, Platelets, FFP), dynamic 30-min drive slot booking, and quick-login dummy accounts for Donors and Hospital Chiefs.
            </p>

            <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100">
              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> De-identified Clinical Data
              </span>
              <button
                onClick={() => setShowToast(false)}
                className="text-xs font-bold text-raktara-700 hover:underline"
              >
                Acknowledge
              </button>
            </div>
          </div>

          <div className="h-1 w-full bg-slate-100">
            <div
              className="h-full bg-raktara-700 transition-all duration-150 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </aside>
      )}
    </>
  );
};
