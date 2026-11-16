import React, { useState } from 'react';
import { 
  Heart, 
  Search, 
  Calendar, 
  UserPlus, 
  ChevronDown, 
  Menu, 
  X, 
  PhoneCall, 
  LogIn, 
  LogOut, 
  UserCheck, 
  Activity, 
  Languages, 
  Layers, 
  ShieldCheck,
  Truck,
  Mic
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export const Navbar = ({ 
  currentView, 
  setCurrentView, 
  onOpenEmergencyModal, 
  onOpenCompatibilityModal, 
  onOpenTracker,
  onOpenVoiceModal
}) => {
  const { lang, toggleLang, t } = useLanguage();
  const { currentUser, logout, emergencyRequests } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const activeRequisitionsCount = emergencyRequests.length;

  const navigateTo = (view) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* RAKTARA Brand Logo */}
          <div 
            onClick={() => navigateTo('home')}
            className="flex items-center gap-3.5 cursor-pointer group select-none"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-raktara-900 to-raktara-700 flex items-center justify-center text-white shadow-glow-ruby transition-transform duration-200 group-hover:scale-105">
              <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24">
                <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                <circle cx="12" cy="14" r="2.5" fill="#881337" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black tracking-tight text-slate-900 group-hover:text-raktara-700 transition-colors font-display">
                  RAK<span className="text-raktara-700">TARA</span>
                </span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-rose-50 text-raktara-700 border border-rose-200">
                  CLINICAL
                </span>
              </div>
              <p className="text-[10px] font-semibold text-slate-500 tracking-wider">
                {t.tagline}
              </p>
            </div>
          </div>

          {/* Center Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-xs font-bold text-slate-700">
            <button
              onClick={() => navigateTo('directory')}
              className={`px-3 py-2 rounded-xl transition-all ${
                currentView === 'directory' 
                  ? 'text-raktara-700 bg-rose-50 font-black' 
                  : 'hover:text-raktara-700 hover:bg-slate-50'
              }`}
            >
              {t.nav.inventoryExplorer}
            </button>

            <button
              onClick={onOpenCompatibilityModal}
              className="px-3 py-2 rounded-xl hover:text-raktara-700 hover:bg-slate-50 transition-all flex items-center gap-1.5"
            >
              <Activity className="w-3.5 h-3.5 text-raktara-700" />
              <span>{t.nav.crossMatch}</span>
            </button>

            <button
              onClick={() => navigateTo('camps')}
              className={`px-3 py-2 rounded-xl transition-all ${
                currentView === 'camps' 
                  ? 'text-raktara-700 bg-rose-50 font-black' 
                  : 'hover:text-raktara-700 hover:bg-slate-50'
              }`}
            >
              {t.nav.drives}
            </button>

            <button
              onClick={() => {
                if (currentView !== 'home') {
                  setCurrentView('home');
                  setTimeout(() => {
                    const el = document.getElementById('eligibility');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }, 150);
                } else {
                  const el = document.getElementById('eligibility');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="px-3 py-2 rounded-xl hover:text-raktara-700 hover:bg-slate-50 transition-all"
            >
              {t.nav.clinicalScreening}
            </button>

            {/* Live Requisition Tracker Trigger */}
            <button
              onClick={() => onOpenTracker()}
              className="px-3 py-2 rounded-xl hover:text-cyan-700 hover:bg-cyan-50/60 text-slate-600 transition-all flex items-center gap-1.5"
              title="View Live Requisition Dispatch Timeline"
            >
              <Truck className="w-3.5 h-3.5 text-cyan-600" />
              <span>Dispatch Tracker ({activeRequisitionsCount})</span>
            </button>
          </nav>

          {/* Right Action Bar */}
          <div className="hidden lg:flex items-center gap-3">
            
            {/* Language Switcher */}
            <button
              onClick={toggleLang}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 transition-colors"
              title="Toggle Language"
            >
              <Languages className="w-3.5 h-3.5 text-raktara-700" />
              <span>{lang === 'en' ? 'हिन्दी' : 'English'}</span>
            </button>

            {/* Voice Triage Assistant Trigger */}
            <button
              onClick={onOpenVoiceModal}
              className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-raktara-800 text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm"
              title="Voice Triage & Natural Language Dictation"
            >
              <Mic className="w-3.5 h-3.5 text-raktara-700 animate-pulse" />
              <span>Voice SOS</span>
            </button>

            {/* Priority Requisition SOS Pill */}
            <button
              onClick={onOpenEmergencyModal}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-raktara-900 to-raktara-700 hover:from-raktara-950 hover:to-raktara-800 text-white font-black text-xs flex items-center gap-2 shadow-glow-ruby transition-all transform active:scale-95"
            >
              <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
              <span>{t.nav.emergencyRequisition}</span>
            </button>

            {/* Auth Dropdown / Profile Button */}
            {currentUser ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="px-3.5 py-2.5 rounded-xl bg-obsidian-900 text-white font-bold text-xs flex items-center gap-2 hover:bg-obsidian-850 transition-all shadow-md"
                >
                  <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="max-w-[120px] truncate">{currentUser.name}</span>
                  {currentUser.bloodGroup && (
                    <span className="bg-rose-500/30 text-rose-200 text-[10px] px-1.5 py-0.5 rounded font-mono">
                      {currentUser.bloodGroup}
                    </span>
                  )}
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </button>

                {userDropdownOpen && (
                  <div 
                    className="absolute top-full right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-slate-200 p-2 z-50 animate-in fade-in slide-in-from-top-2"
                    onMouseLeave={() => setUserDropdownOpen(false)}
                  >
                    <div className="p-3 border-b border-slate-100">
                      <div className="text-xs font-black text-slate-900">{currentUser.name}</div>
                      <div className="text-[11px] text-slate-500 font-mono">{currentUser.email}</div>
                      <div className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-800">
                        Role: {currentUser.role.toUpperCase()}
                      </div>
                    </div>

                    <button
                      onClick={() => navigateTo(currentUser.role === 'bank' ? 'bank-dashboard' : 'donor-dashboard')}
                      className="w-full text-left p-2.5 rounded-xl hover:bg-rose-50 text-xs font-bold text-slate-800 flex items-center gap-2 mt-1"
                    >
                      <UserCheck className="w-4 h-4 text-raktara-700" />
                      <span>{currentUser.role === 'bank' ? 'Hospital EHR Console' : 'My Donor Passport'}</span>
                    </button>

                    <button
                      onClick={() => {
                        logout();
                        navigateTo('home');
                      }}
                      className="w-full text-left p-2.5 rounded-xl hover:bg-rose-50 text-xs font-bold text-rose-700 flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>{t.nav.logout}</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => navigateTo('login')}
                className="px-4 py-2.5 rounded-xl bg-obsidian-900 hover:bg-obsidian-850 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-md"
              >
                <LogIn className="w-3.5 h-3.5 text-rose-400" />
                <span>{t.nav.accessPortal}</span>
              </button>
            )}

          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleLang}
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-700"
            >
              {lang === 'en' ? 'हिं' : 'EN'}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-4">
          <div className="space-y-1">
            <button
              onClick={() => navigateTo('home')}
              className="w-full text-left px-3 py-2 rounded-xl text-sm font-bold text-slate-900 hover:bg-rose-50"
            >
              Home & Telemetry
            </button>
            <button
              onClick={() => navigateTo('directory')}
              className="w-full text-left px-3 py-2 rounded-xl text-sm font-bold text-slate-900 hover:bg-rose-50 flex items-center justify-between"
            >
              <span>{t.nav.inventoryExplorer}</span>
              <span className="text-[11px] bg-rose-100 text-rose-900 px-2 py-0.5 rounded-full font-bold">4.9k</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCompatibilityModal();
              }}
              className="w-full text-left px-3 py-2 rounded-xl text-sm font-bold text-slate-900 hover:bg-rose-50"
            >
              {t.nav.crossMatch}
            </button>
            <button
              onClick={() => navigateTo('camps')}
              className="w-full text-left px-3 py-2 rounded-xl text-sm font-bold text-slate-900 hover:bg-rose-50"
            >
              {t.nav.drives}
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTracker();
              }}
              className="w-full text-left px-3 py-2 rounded-xl text-sm font-bold text-cyan-700 hover:bg-cyan-50 flex items-center justify-between"
            >
              <span>Live Dispatch Tracker</span>
              <span className="text-[11px] bg-cyan-100 text-cyan-900 px-2 py-0.5 rounded-full font-bold">
                {activeRequisitionsCount} Active
              </span>
            </button>
          </div>

          <div className="pt-3 border-t border-slate-100 space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenVoiceModal) onOpenVoiceModal();
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-rose-50 border border-rose-200 text-raktara-800 font-bold text-xs flex items-center justify-center gap-2 shadow-sm"
            >
              <Mic className="w-4 h-4 text-raktara-700 animate-pulse" />
              <span>Voice Triage (आवाज़ सहायता)</span>
            </button>

            <button
              onClick={() => {
                onOpenEmergencyModal();
                setMobileMenuOpen(false);
              }}
              className="w-full py-3 px-4 rounded-xl bg-raktara-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md"
            >
              <PhoneCall className="w-4 h-4" />
              <span>{t.nav.emergencyRequisition}</span>
            </button>

            {currentUser ? (
              <div className="space-y-1">
                <button
                  onClick={() => navigateTo(currentUser.role === 'bank' ? 'bank-dashboard' : 'donor-dashboard')}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-100 text-slate-900 font-bold text-xs flex items-center justify-center gap-2"
                >
                  <UserCheck className="w-4 h-4 text-emerald-600" />
                  <span>Open {currentUser.role === 'bank' ? 'Hospital Console' : 'Donor Passport'}</span>
                </button>
                <button
                  onClick={() => {
                    logout();
                    navigateTo('home');
                  }}
                  className="w-full py-2 px-4 rounded-xl text-rose-700 font-bold text-xs text-center"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={() => navigateTo('login')}
                className="w-full py-3 px-4 rounded-xl bg-obsidian-900 text-white font-bold text-xs flex items-center justify-center gap-2"
              >
                <LogIn className="w-4 h-4 text-rose-400" />
                <span>{t.nav.accessPortal} (Dummy Credentials)</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
