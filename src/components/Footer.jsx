import React from 'react';
import { ShieldCheck, Phone, Activity, Heart, Truck, Lock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const Footer = ({ setCurrentView, onOpenEmergencyModal, onOpenTracker }) => {
  const { t } = useLanguage();

  return (
    <footer className="bg-obsidian-900 text-slate-400 border-t border-obsidian-700 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-obsidian-700">
          
          {/* Brand & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-raktara-900 to-raktara-700 flex items-center justify-center text-white shadow-glow-ruby">
                <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                  <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                  <circle cx="12" cy="14" r="2.5" fill="#881337" />
                </svg>
              </div>
              <span className="text-2xl font-black text-white tracking-tight font-display">
                RAK<span className="text-raktara-600">TARA</span>
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              An intelligent clinical blood supply orchestration platform connecting Level-1 trauma centers, accredited blood facilities, and voluntary donors with component-level visibility.
            </p>

            {/* Verification badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              <div className="px-3 py-1.5 rounded-xl bg-obsidian-850 border border-obsidian-700 text-xs text-slate-300 flex items-center gap-2 font-mono">
                <Phone className="w-3.5 h-3.5 text-rose-400" />
                <span>Switchboard: <strong className="text-white">1800-RAKTARA-RELAY</strong></span>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-obsidian-850 border border-obsidian-700 text-xs text-slate-300 flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>ISO-15189 & NABH Aligned</span>
              </div>
            </div>
          </div>

          {/* Quick Links: Transfusion Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Clinical Transfusion
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={onOpenEmergencyModal}
                  className="hover:text-rose-400 transition-colors flex items-center gap-1.5 text-rose-300 font-bold"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-ping"></span>
                  ICU / ER Priority Requisition
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onOpenTracker()}
                  className="hover:text-cyan-400 transition-colors flex items-center gap-1.5 text-cyan-300 font-semibold"
                >
                  <Truck className="w-3.5 h-3.5 text-cyan-400" />
                  Live Requisition Tracker
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentView('directory')}
                  className="hover:text-white transition-colors"
                >
                  Component Inventory Explorer
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentView('directory')}
                  className="hover:text-white transition-colors"
                >
                  Platelets (SDP) Reserves
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentView('directory')}
                  className="hover:text-white transition-colors"
                >
                  Fresh Frozen Plasma (FFP)
                </button>
              </li>
            </ul>
          </div>

          {/* Voluntary Donors */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Voluntary Lifesavers
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => setCurrentView('register')}
                  className="hover:text-white transition-colors text-slate-300 font-semibold"
                >
                  Register Donor Passport
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentView('camps')}
                  className="hover:text-white transition-colors"
                >
                  Book 30-Min Drive Slot
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    setCurrentView('home');
                    setTimeout(() => {
                      const el = document.getElementById('eligibility');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }, 150);
                  }}
                  className="hover:text-white transition-colors"
                >
                  Clinical Readiness Screening
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentView('donor-dashboard')}
                  className="hover:text-white transition-colors"
                >
                  Deferral & Recovery Engine
                </button>
              </li>
            </ul>
          </div>

          {/* Hospitals & Centers */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Enterprise Access
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => setCurrentView('login')}
                  className="hover:text-white transition-colors font-semibold text-slate-300"
                >
                  Dummy Credentials Portal
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentView('bank-dashboard')}
                  className="hover:text-white transition-colors"
                >
                  Hospital Inventory Console
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentView('camp-register')}
                  className="hover:text-white transition-colors"
                >
                  Schedule Community Drive
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentView('bank-register')}
                  className="hover:text-white transition-colors"
                >
                  Facility Accreditation Intake
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Regulatory & Privacy Standards */}
        <div className="py-8 border-b border-obsidian-700 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-6 font-semibold">
            <span className="text-slate-400">Governance & Quality Frameworks:</span>
            <span>National Transfusion Medicine Directorate</span>
            <span>Drugs & Cosmetics Act Transfusion Standards</span>
            <span>Cold-Chain Telemetry ISO-15189</span>
            <span>Zero Commercialization Mandate</span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[11px]">
            <Lock className="w-3.5 h-3.5" />
            <span>Encrypted Tokenized Requisitions</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; 2026 RAKTARA Clinical Systems. <em>Every Drop. A Connected Lifeline.</em>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <a href="#privacy" className="hover:text-slate-300">Privacy & De-identification Protocol</a>
            <a href="#terms" className="hover:text-slate-300">Clinical Terms</a>
            <a href="#security" className="hover:text-slate-300">Cold-Chain Standards</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
