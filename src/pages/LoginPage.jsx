import React, { useState } from 'react';
import { 
  LogIn, 
  Key, 
  Mail, 
  Building2, 
  User, 
  Sparkles, 
  ShieldCheck, 
  Lock, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';
import { useAuth, DUMMY_CREDENTIALS } from '../context/AuthContext';

export const LoginPage = ({ setCurrentView }) => {
  const { loginWithCredentials, quickLogin } = useAuth();
  
  const [activeTab, setActiveTab] = useState('donor');
  const [authMode, setAuthMode] = useState('password');
  
  const [identity, setIdentity] = useState('');
  const [password, setPassword] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleQuickLogin = (role) => {
    quickLogin(role);
    if (role === 'bank') {
      setCurrentView('bank-dashboard');
    } else {
      setCurrentView('donor-dashboard');
    }
  };

  const handleFillCredentials = (role) => {
    const cred = DUMMY_CREDENTIALS[role];
    if (role === 'bank') {
      setActiveTab('bank');
      setIdentity(cred.email);
      setPassword(cred.password);
    } else {
      setActiveTab('donor');
      setIdentity(cred.email);
      setPassword(cred.password);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (authMode === 'otp') {
      if (otpCode !== '123456') {
        setErrorMsg('Invalid simulated passcode. Use dummy code: 123456');
        return;
      }
      handleQuickLogin('donor');
      return;
    }

    if (!identity || !password) {
      setErrorMsg('Please enter both identity email/phone and password.');
      return;
    }

    const res = loginWithCredentials(identity, password, activeTab);
    if (res.success) {
      if (res.user.role === 'bank') {
        setCurrentView('bank-dashboard');
      } else {
        setCurrentView('donor-dashboard');
      }
    } else {
      setErrorMsg('Invalid credentials. Check the quick-access card above.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      
      {/* Title */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-rose-100 text-raktara-900 border border-rose-200">
          <Lock className="w-3.5 h-3.5 text-raktara-700" />
          <span>Access Portals & Role Simulation</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
          Sign In to RAKTARA
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
          Access your digital donor passport, live cold-chain inventory consoles, and emergency dispatch management.
        </p>
      </div>

      {/* QUICK ACCESS DUMMY CREDENTIALS */}
      <div className="bg-gradient-to-r from-rose-50 via-white to-rose-50 rounded-3xl border-2 border-rose-200 p-6 sm:p-7 shadow-xl space-y-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-rose-100">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-raktara-700 text-white shadow-glow-ruby">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 text-base font-display">Quick Access Evaluation Credentials</h2>
              <p className="text-xs text-slate-500">Tap any role to immediately sign in and inspect all clinical workflows:</p>
            </div>
          </div>
          <span className="text-[11px] font-mono font-bold bg-rose-100 text-rose-900 px-2.5 py-1 rounded-full">
            1-Click Authenticated
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Donor Card */}
          <div className="p-4 rounded-2xl bg-white border border-rose-100 shadow-sm flex flex-col justify-between space-y-3 hover:border-raktara-700 transition-all">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-raktara-700 uppercase tracking-wider flex items-center gap-1 font-mono">
                  <User className="w-3.5 h-3.5" /> Voluntary Donor
                </span>
                <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded font-mono font-bold">O+</span>
              </div>
              <div className="text-xs text-slate-800 font-bold">{DUMMY_CREDENTIALS.donor.displayName}</div>
              <div className="text-[11px] font-mono text-slate-500 space-y-0.5 bg-slate-50 p-2 rounded-lg">
                <div>ID: <strong className="text-slate-800">{DUMMY_CREDENTIALS.donor.email}</strong></div>
                <div>Pass: <strong className="text-slate-800">{DUMMY_CREDENTIALS.donor.password}</strong></div>
                <div>OTP: <strong className="text-emerald-700">{DUMMY_CREDENTIALS.donor.otp}</strong></div>
              </div>
            </div>

            <button
              onClick={() => handleQuickLogin('donor')}
              className="w-full py-2 px-3 rounded-xl bg-raktara-700 hover:bg-raktara-800 text-white text-xs font-bold shadow-sm transition-all"
            >
              Sign In as Donor &rarr;
            </button>
          </div>

          {/* Hospital Chief Card */}
          <div className="p-4 rounded-2xl bg-white border border-rose-100 shadow-sm flex flex-col justify-between space-y-3 hover:border-raktara-700 transition-all">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-1 font-mono">
                  <Building2 className="w-3.5 h-3.5 text-raktara-700" /> Hospital Chief
                </span>
                <span className="text-[10px] bg-emerald-50 text-emerald-800 px-1.5 py-0.5 rounded font-bold font-mono">Level-1</span>
              </div>
              <div className="text-xs text-slate-800 font-bold">{DUMMY_CREDENTIALS.bank.name}</div>
              <div className="text-[11px] font-mono text-slate-500 space-y-0.5 bg-slate-50 p-2 rounded-lg">
                <div>ID: <strong className="text-slate-800">{DUMMY_CREDENTIALS.bank.email}</strong></div>
                <div>Pass: <strong className="text-slate-800">{DUMMY_CREDENTIALS.bank.password}</strong></div>
                <div>Console: <strong className="text-emerald-700">5-Component EHR</strong></div>
              </div>
            </div>

            <button
              onClick={() => handleQuickLogin('bank')}
              className="w-full py-2 px-3 rounded-xl bg-obsidian-900 hover:bg-obsidian-850 text-white text-xs font-bold shadow-sm transition-all"
            >
              Sign In as Hospital Chief &rarr;
            </button>
          </div>

          {/* Coordinator Card */}
          <div className="p-4 rounded-2xl bg-white border border-rose-100 shadow-sm flex flex-col justify-between space-y-3 hover:border-raktara-700 transition-all">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-1 font-mono">
                  <ShieldCheck className="w-3.5 h-3.5 text-raktara-700" /> Drive Director
                </span>
                <span className="text-[10px] bg-rose-50 text-rose-800 px-1.5 py-0.5 rounded font-bold font-mono">Network</span>
              </div>
              <div className="text-xs text-slate-800 font-bold">{DUMMY_CREDENTIALS.coordinator.name}</div>
              <div className="text-[11px] font-mono text-slate-500 space-y-0.5 bg-slate-50 p-2 rounded-lg">
                <div>ID: <strong className="text-slate-800">{DUMMY_CREDENTIALS.coordinator.email}</strong></div>
                <div>Pass: <strong className="text-slate-800">{DUMMY_CREDENTIALS.coordinator.password}</strong></div>
                <div>Drives: <strong className="text-emerald-700">28 Active</strong></div>
              </div>
            </div>

            <button
              onClick={() => handleQuickLogin('coordinator')}
              className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold shadow-sm transition-all"
            >
              Sign In as Director &rarr;
            </button>
          </div>

        </div>
      </div>

      {/* Manual Input Form */}
      <div className="max-w-md mx-auto bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden p-6 sm:p-8 space-y-6">
        
        <div className="flex bg-slate-100 p-1 rounded-2xl">
          <button
            onClick={() => {
              setActiveTab('donor');
              setErrorMsg('');
            }}
            className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all ${
              activeTab === 'donor'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Voluntary Donor
          </button>
          <button
            onClick={() => {
              setActiveTab('bank');
              setErrorMsg('');
            }}
            className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all ${
              activeTab === 'bank'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Hospital Center
          </button>
        </div>

        {activeTab === 'donor' && (
          <div className="flex justify-center gap-4 text-xs font-semibold text-slate-500">
            <button
              type="button"
              onClick={() => setAuthMode('password')}
              className={`pb-1 border-b-2 transition-all ${
                authMode === 'password' ? 'border-raktara-700 text-raktara-700 font-bold' : 'border-transparent hover:text-slate-800'
              }`}
            >
              Password Login
            </button>
            <button
              type="button"
              onClick={() => setAuthMode('otp')}
              className={`pb-1 border-b-2 transition-all ${
                authMode === 'otp' ? 'border-raktara-700 text-raktara-700 font-bold' : 'border-transparent hover:text-slate-800'
              }`}
            >
              Mobile Passcode
            </button>
          </div>
        )}

        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {authMode === 'otp' && activeTab === 'donor' ? (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Registered Mobile Number
                </label>
                <div className="flex gap-2">
                  <span className="px-3 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 flex items-center font-mono">
                    +91
                  </span>
                  <input
                    type="tel"
                    placeholder="9876543210"
                    defaultValue="9876543210"
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                  />
                  <button
                    type="button"
                    onClick={() => setOtpSent(true)}
                    className="px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold"
                  >
                    {otpSent ? 'Resend' : 'Send'}
                  </button>
                </div>
              </div>

              {otpSent && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
                  Simulated Passcode: <strong className="font-mono">123456</strong>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Enter 6-Digit Passcode
                </label>
                <input
                  type="text"
                  placeholder="123456"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-center font-mono text-base font-bold tracking-widest focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {activeTab === 'bank' ? 'Facility Email / Center ID' : 'Email Address or ID'}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    placeholder={activeTab === 'bank' ? 'admin@apex.raktara.org' : 'donor@raktara.org'}
                    value={identity}
                    onChange={(e) => setIdentity(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-raktara-700"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-semibold text-slate-700">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => handleFillCredentials(activeTab)}
                    className="text-[11px] text-raktara-700 font-semibold hover:underline"
                  >
                    Auto-fill dummy password
                  </button>
                </div>
                <div className="relative">
                  <Key className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-raktara-700"
                  />
                </div>
              </div>
            </>
          )}

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-obsidian-900 hover:bg-obsidian-850 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
            >
              <LogIn className="w-4 h-4 text-rose-400" />
              <span>Authenticate Session</span>
            </button>
          </div>
        </form>

        <div className="text-center pt-2 text-xs text-slate-500 border-t border-slate-100">
          <span>New lifesaver? </span>
          <button
            onClick={() => setCurrentView('register')}
            className="font-bold text-raktara-700 hover:underline"
          >
            Create Digital Passport
          </button>
        </div>

      </div>

    </div>
  );
};
