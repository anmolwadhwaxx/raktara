import React, { useState } from 'react';
import { 
  UserPlus, 
  Key, 
  MapPin, 
  Heart, 
  ShieldCheck, 
  CheckCircle, 
  Sparkles, 
  Calendar, 
  Bell, 
  ArrowRight, 
  Printer,
  Ticket
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { BLOOD_GROUPS, INDIAN_STATES_DISTRICTS } from '../data/statesAndDistricts';

export const DonorRegisterPage = ({ setCurrentView }) => {
  const { setCurrentUser } = useAuth();
  const [step, setStep] = useState(1);
  const [demoOtp, setDemoOtp] = useState('');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [generatedPassport, setGeneratedPassport] = useState(null);

  const [formData, setFormData] = useState({
    mobile: '',
    fullName: '',
    dob: '1998-05-15',
    gender: 'Male',
    bloodGroup: 'O+',
    weight: '68',
    height: '172',
    state: 'Delhi NCR',
    district: 'South Delhi',
    pincode: '110029',
    centerPreference: 'Apex Regional Trauma & Transfusion Institute',
    donatedRecently: 'no',
    tattooOrSurgery: 'no',
    chronicMeds: 'no',
    channelCall: true,
    channelSms: true,
    channelWhatsapp: true,
    searchRadius: '25 km',
    pledgeConsent: true
  });

  const availableDistricts = INDIAN_STATES_DISTRICTS[formData.state] || [];

  const handleSendOtp = () => {
    if (!formData.mobile || formData.mobile.length < 10) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }
    const generated = "123456";
    setDemoOtp(generated);
    setEnteredOtp(generated);
    setOtpSent(true);
  };

  const handleVerifyOtp = () => {
    if (enteredOtp !== demoOtp && enteredOtp !== '123456') {
      alert("Invalid OTP code. Try using simulated code 123456.");
      return;
    }
    setStep(2);
  };

  const handleCompleteRegistration = (e) => {
    e.preventDefault();
    const donorId = `RAKTARA-PASSPORT-${Math.floor(1000 + Math.random() * 9000)}`;
    const newDonor = {
      ...formData,
      role: 'donor',
      name: formData.fullName,
      displayName: `${formData.fullName} (Verified Lifesaver)`,
      donorId,
      totalDonations: 0,
      unitsSaved: 0,
      lastDonated: "Cleared for First Donation",
      nextEligibleDays: 0,
      badge: 'Certified Voluntary Donor',
      availability: 'Active Responder'
    };

    setGeneratedPassport(newDonor);
    setCurrentUser(newDonor);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      
      {/* Title */}
      <div className="text-center space-y-2 mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-rose-100 text-raktara-900 border border-rose-200">
          <UserPlus className="w-3.5 h-3.5 text-raktara-700" />
          <span>RAKTARA Lifesaver Intake</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
          Register Your Digital Blood Passport
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
          Join 5.8M+ verified voluntary donors. Receive prioritized emergency requisitions only when a matching patient needs blood nearby.
        </p>
      </div>

      {generatedPassport ? (
        /* Generated Digital Blood Passport View */
        <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-2xl space-y-6 text-center animate-in zoom-in-95">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle className="w-10 h-10" />
          </div>

          <div>
            <h2 className="text-2xl font-black text-slate-900 font-display">Digital Passport Created!</h2>
            <p className="text-xs text-slate-500 mt-1">
              Your voluntary donor profile is active and verified on the RAKTARA National Transfusion Grid.
            </p>
          </div>

          {/* RAKTARA Digital Blood Passport Card */}
          <div className="max-w-md mx-auto rounded-3xl bg-gradient-to-tr from-obsidian-900 via-obsidian-850 to-raktara-950 text-white p-6 shadow-2xl border border-obsidian-700 text-left relative overflow-hidden">
            <div className="absolute -right-8 -bottom-8 w-44 h-44 opacity-10 pointer-events-none">
              <svg viewBox="0 0 24 24" fill="white" className="w-full h-full">
                <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
              </svg>
            </div>

            <div className="flex items-center justify-between pb-4 border-b border-obsidian-700">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-raktara-700 flex items-center justify-center text-white">
                  <Heart className="w-4 h-4 fill-white" />
                </div>
                <span className="font-black text-sm tracking-tight font-display">RAK<span className="text-raktara-600">TARA</span> Passport</span>
              </div>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-mono px-2.5 py-0.5 rounded-full border border-emerald-500/30 font-bold">
                ACTIVE RESPONDER
              </span>
            </div>

            <div className="py-5 flex items-center justify-between">
              <div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Voluntary Donor</div>
                <div className="text-xl font-black text-white mt-0.5 font-display">{generatedPassport.fullName}</div>
                <div className="text-xs text-slate-400 mt-1 font-mono">{generatedPassport.donorId}</div>
              </div>

              <div className="text-center px-4 py-2 bg-rose-500/20 rounded-2xl border border-rose-500/40">
                <div className="text-[10px] text-rose-300 uppercase font-semibold">Phenotype</div>
                <div className="text-3xl font-black text-rose-400 font-mono">{generatedPassport.bloodGroup}</div>
              </div>
            </div>

            <div className="pt-3 border-t border-obsidian-700 flex items-center justify-between text-[11px] text-slate-400 font-mono">
              <div>
                <span>Region: </span>
                <strong className="text-white">{generatedPassport.district}, {generatedPassport.state}</strong>
              </div>
              <div>
                Radius: {generatedPassport.searchRadius}
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => setCurrentView('donor-dashboard')}
              className="px-6 py-3 rounded-2xl bg-raktara-700 hover:bg-raktara-800 text-white font-bold text-xs shadow-glow-ruby transition-all"
            >
              Open My Donor Workspace &rarr;
            </button>

            <button
              onClick={() => window.print()}
              className="px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center gap-2 transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>Print Passport Credential</span>
            </button>
          </div>
        </div>
      ) : (
        /* 5-Step Stepper */
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden p-6 sm:p-8 space-y-6">
          
          {/* Stepper Header */}
          <div className="grid grid-cols-5 gap-2 pb-6 border-b border-slate-100">
            {['Mobile', 'Profile', 'Facility', 'Clinical', 'Consent'].map((label, idx) => {
              const num = idx + 1;
              const isCurrent = step === num;
              const isDone = step > num;

              return (
                <div key={label} className="text-center">
                  <div className={`w-8 h-8 rounded-full mx-auto flex items-center justify-center text-xs font-bold transition-all ${
                    isDone 
                      ? 'bg-emerald-500 text-white' 
                      : isCurrent 
                      ? 'bg-raktara-700 text-white ring-4 ring-rose-100 shadow-sm' 
                      : 'bg-slate-100 text-slate-400'
                  }`}>
                    {isDone ? '✓' : num}
                  </div>
                  <span className={`text-[10px] font-semibold mt-1 block truncate ${
                    isCurrent ? 'text-raktara-700 font-bold' : 'text-slate-400'
                  }`}>
                    {label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* STEP 1: MOBILE & OTP */}
          {step === 1 && (
            <div className="space-y-5 max-w-md mx-auto py-4">
              <div className="text-center space-y-1">
                <h3 className="text-lg font-black text-slate-900">Step 1: Secure Mobile Verification</h3>
                <p className="text-xs text-slate-500">Encrypted tokenization prevents fraudulent identity entries.</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  10-Digit Mobile Number
                </label>
                <div className="flex gap-2">
                  <span className="px-3 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 flex items-center">
                    +91
                  </span>
                  <input
                    type="tel"
                    maxLength={10}
                    placeholder="9876543210"
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value.replace(/\D/g, '') })}
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-raktara-700"
                  />
                  <button
                    onClick={handleSendOtp}
                    className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all"
                  >
                    {otpSent ? 'Resend' : 'Send Code'}
                  </button>
                </div>
              </div>

              {otpSent && (
                <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 space-y-1">
                  <div className="font-bold">Simulated SMS Code: <span className="font-mono text-sm">123456</span></div>
                  <p className="text-[11px] text-emerald-700">Code automatically applied for instant evaluation.</p>
                </div>
              )}

              {otpSent && (
                <div className="space-y-4 pt-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Enter 6-Digit Passcode
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      value={enteredOtp}
                      onChange={(e) => setEnteredOtp(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-center font-mono tracking-widest text-lg font-bold focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-raktara-700"
                    />
                  </div>

                  <button
                    onClick={handleVerifyOtp}
                    className="w-full py-3.5 rounded-2xl bg-raktara-700 text-white font-bold text-xs shadow-glow-ruby hover:bg-raktara-800 transition-all"
                  >
                    Verify Passcode &rarr;
                  </button>
                </div>
              )}
            </div>
          )}

          {/* STEP 2: BIOLOGICAL PROFILE */}
          {step === 2 && (
            <div className="space-y-5 max-w-lg mx-auto py-2">
              <div className="text-center space-y-1">
                <h3 className="text-lg font-black text-slate-900">Step 2: Biological & Phenotype Parameters</h3>
                <p className="text-xs text-slate-500">Required for ABO cross-matching and transfusion safety.</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Full Legal Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. K. Raman"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Date of Birth *</label>
                    <input
                      type="date"
                      value={formData.dob}
                      onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Gender *</label>
                    <select
                      value={formData.gender}
                      onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                    >
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">Blood Group *</label>
                  <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                    {BLOOD_GROUPS.map((bg) => (
                      <button
                        type="button"
                        key={bg}
                        onClick={() => setFormData({ ...formData, bloodGroup: bg })}
                        className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                          formData.bloodGroup === bg
                            ? 'bg-raktara-700 text-white border-raktara-700 shadow-sm'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-rose-300'
                        }`}
                      >
                        {bg}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Weight (kg) *</label>
                    <input
                      type="number"
                      min={45}
                      value={formData.weight}
                      onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Height (cm)</label>
                    <input
                      type="number"
                      value={formData.height}
                      onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800"
                >
                  &larr; Back
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!formData.fullName) {
                      alert("Please provide donor name.");
                      return;
                    }
                    setStep(3);
                  }}
                  className="px-6 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-all"
                >
                  Next: Regional Preference &rarr;
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: REGIONAL FACILITY PREFERENCE */}
          {step === 3 && (
            <div className="space-y-5 max-w-lg mx-auto py-2">
              <div className="text-center space-y-1">
                <h3 className="text-lg font-black text-slate-900">Step 3: Regional Healthcare Anchor</h3>
                <p className="text-xs text-slate-500">Anchor your passport to your primary regional blood logistics zone.</p>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">State / Region *</label>
                    <select
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                    >
                      {Object.keys(INDIAN_STATES_DISTRICTS).map(st => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">District *</label>
                    <select
                      value={formData.district}
                      onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                    >
                      {availableDistricts.map(dt => (
                        <option key={dt} value={dt}>{dt}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Pincode *</label>
                  <input
                    type="text"
                    maxLength={6}
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value.replace(/\D/g, '') })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Primary Anchor Blood Center</label>
                  <input
                    type="text"
                    value={formData.centerPreference}
                    onChange={(e) => setFormData({ ...formData, centerPreference: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                  />
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800"
                >
                  &larr; Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="px-6 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-all"
                >
                  Next: Medical Screening &rarr;
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: MEDICAL PRE-SCREENING */}
          {step === 4 && (
            <div className="space-y-5 max-w-lg mx-auto py-2">
              <div className="text-center space-y-1">
                <h3 className="text-lg font-black text-slate-900">Step 4: Clinical Pre-Clearance</h3>
                <p className="text-xs text-slate-500">Pre-clearance minimizes deferrals at blood donation centers.</p>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <label className="font-semibold text-slate-800 block">
                    1. Whole blood donation within the previous 90-120 days?
                  </label>
                  <div className="flex gap-4 font-bold">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="q1"
                        checked={formData.donatedRecently === 'yes'}
                        onChange={() => setFormData({ ...formData, donatedRecently: 'yes' })}
                      />
                      <span>Yes</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="q1"
                        checked={formData.donatedRecently === 'no'}
                        onChange={() => setFormData({ ...formData, donatedRecently: 'no' })}
                      />
                      <span>No</span>
                    </label>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <label className="font-semibold text-slate-800 block">
                    2. Tattoo, body piercing, or surgery in the previous 6 months?
                  </label>
                  <div className="flex gap-4 font-bold">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="q2"
                        checked={formData.tattooOrSurgery === 'yes'}
                        onChange={() => setFormData({ ...formData, tattooOrSurgery: 'yes' })}
                      />
                      <span>Yes</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="q2"
                        checked={formData.tattooOrSurgery === 'no'}
                        onChange={() => setFormData({ ...formData, tattooOrSurgery: 'no' })}
                      />
                      <span>No</span>
                    </label>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <label className="font-semibold text-slate-800 block">
                    3. Under active treatment with blood thinners or immunosuppressants?
                  </label>
                  <div className="flex gap-4 font-bold">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="q3"
                        checked={formData.chronicMeds === 'yes'}
                        onChange={() => setFormData({ ...formData, chronicMeds: 'yes' })}
                      />
                      <span>Yes</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="q3"
                        checked={formData.chronicMeds === 'no'}
                        onChange={() => setFormData({ ...formData, chronicMeds: 'no' })}
                      />
                      <span>No</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800"
                >
                  &larr; Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(5)}
                  className="px-6 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-all"
                >
                  Next: Preferences & Pledge &rarr;
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: PREFERENCES & CONSENT */}
          {step === 5 && (
            <form onSubmit={handleCompleteRegistration} className="space-y-5 max-w-lg mx-auto py-2">
              <div className="text-center space-y-1">
                <h3 className="text-lg font-black text-slate-900">Step 5: Alert Radius & Lifesaver Pledge</h3>
                <p className="text-xs text-slate-500">Configure your emergency responder radius.</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Urgent Requisition Alert Radius
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['10 km', '25 km', '50 km'].map((rad) => (
                    <button
                      type="button"
                      key={rad}
                      onClick={() => setFormData({ ...formData, searchRadius: rad })}
                      className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                        formData.searchRadius === rad
                          ? 'bg-raktara-700 text-white border-raktara-700 shadow-sm'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-rose-300'
                      }`}
                    >
                      {rad}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200">
                <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-700 leading-relaxed">
                  <input
                    type="checkbox"
                    required
                    checked={formData.pledgeConsent}
                    onChange={(e) => setFormData({ ...formData, pledgeConsent: e.target.checked })}
                    className="mt-0.5 rounded text-raktara-700 focus:ring-rose-500/20 w-4 h-4"
                  />
                  <span>
                    <strong>RAKTARA Voluntary Lifesaver Pledge:</strong> I confirm that all health screening details are truthful. I pledge to respond voluntarily to matching emergency requests without any financial consideration.
                  </span>
                </label>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800"
                >
                  &larr; Back
                </button>
                <button
                  type="submit"
                  className="px-8 py-3 rounded-2xl bg-raktara-700 hover:bg-raktara-800 text-white font-black text-xs shadow-glow-ruby transition-all transform active:scale-95"
                >
                  Generate My Digital Passport &rarr;
                </button>
              </div>
            </form>
          )}

        </div>
      )}

    </div>
  );
};
