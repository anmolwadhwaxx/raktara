import React, { useState } from 'react';
import { 
  Building2, 
  ShieldCheck, 
  CheckCircle, 
  ArrowLeft, 
  Phone, 
  MapPin, 
  Thermometer, 
  Activity, 
  Layers, 
  Truck,
  Award,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { INDIAN_STATES_DISTRICTS, BLOOD_GROUPS } from '../data/statesAndDistricts';

export const BankRegisterPage = ({ setCurrentView }) => {
  const { addNewBloodBank } = useAuth();
  const [submitted, setSubmitted] = useState(false);
  const [createdBank, setCreatedBank] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    tier: 'Regional Blood Transfusion Center (RBTC)',
    licenseNo: 'DL-NBTS-2026-',
    category: 'Accredited Hospital Center',
    state: 'Delhi NCR',
    district: 'Central Delhi',
    city: 'New Delhi',
    address: '',
    campus: 'Main Hospital Medical Block',
    pincode: '110001',
    phone: '',
    helpline: '1800-RAKTARA-HUB',
    email: '',
    timing: '24/7 Transfusion Active',
    coldChainTemp: '2.8°C (Monitored)',
    apheresisSuites: 2,
    transitRadiusKm: 25,
    componentsAvailable: [
      "Packed Red Blood Cells (PRBC)",
      "Single Donor Platelets (SDP)",
      "Fresh Frozen Plasma (FFP)",
      "Cryoprecipitate",
      "Whole Blood"
    ],
    stock: { "A+": 12, "A-": 3, "B+": 16, "B-": 2, "O+": 24, "O-": 4, "AB+": 6, "AB-": 1 },
    componentStock: {
      "PRBC": { "A+": 12, "A-": 3, "B+": 16, "B-": 2, "O+": 24, "O-": 4, "AB+": 6, "AB-": 1 },
      "SDP Platelets": { "A+": 4, "A-": 1, "B+": 5, "B-": 1, "O+": 8, "O-": 2, "AB+": 2, "AB-": 1 },
      "FFP": { "A+": 10, "A-": 3, "B+": 12, "B-": 2, "O+": 18, "O-": 3, "AB+": 6, "AB-": 2 },
      "CRYO": { "A+": 3, "A-": 1, "B+": 4, "B-": 1, "O+": 6, "O-": 1, "AB+": 2, "AB-": 1 },
      "Whole Blood": { "A+": 6, "A-": 2, "B+": 8, "B-": 1, "O+": 10, "O-": 2, "AB+": 3, "AB-": 1 }
    }
  });

  const availableDistricts = INDIAN_STATES_DISTRICTS[formData.state] || [
    "Central Delhi", "South Delhi", "North Delhi", "East Delhi", "West Delhi", "Gurugram", "Noida"
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.address || !formData.phone) {
      alert("Please provide the facility name, address, and emergency contact phone.");
      return;
    }

    const result = addNewBloodBank({
      ...formData,
      verified: true
    });

    setCreatedBank(result);
    setSubmitted(true);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <button
        onClick={() => setCurrentView('directory')}
        className="text-xs font-bold text-slate-500 hover:text-slate-900 flex items-center gap-1.5 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Blood Directory
      </button>

      {submitted && createdBank ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center space-y-6 shadow-xl animate-in fade-in">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle className="w-10 h-10" />
          </div>

          <div className="space-y-1">
            <div className="text-xs font-mono font-bold text-raktara-700 bg-rose-50 px-3 py-1 rounded-full inline-block border border-rose-200">
              FACILITY ID: {createdBank.id.toUpperCase()}
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight mt-2">
              Facility Integrated into RAKTARA Grid!
            </h2>
            <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
              Your blood transfusion center is now connected to the RAKTARA National Emergency Grid. Real-time reserve telemetry, component allocations, and ICU dispatches are active.
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 text-left text-xs space-y-2.5 max-w-md mx-auto">
            <div className="flex justify-between">
              <span className="text-slate-400">Center Name:</span>
              <strong className="text-slate-900">{createdBank.name}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Tier:</span>
              <strong className="text-raktara-700">{createdBank.tier}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Accreditation Lic:</span>
              <span className="font-mono text-slate-800">{createdBank.licenseNo}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Cold-Chain Status:</span>
              <strong className="text-emerald-700 font-mono">2.8°C Active Telemetry</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Operating Status:</span>
              <strong className="text-slate-900">{createdBank.timing}</strong>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 justify-center pt-2">
            <button
              onClick={() => setCurrentView('directory')}
              className="px-6 py-3 rounded-2xl bg-raktara-700 hover:bg-raktara-800 text-white font-bold text-xs shadow-lg shadow-rose-900/20 transition-all"
            >
              View in National Directory &rarr;
            </button>
            <button
              onClick={() => setCurrentView('bank-dashboard')}
              className="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors"
            >
              Open Hospital EHR Console
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-raktara-800 border border-rose-200 mb-2">
              <Building2 className="w-3.5 h-3.5 text-raktara-700" />
              <span>Accreditation Onboarding</span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Register Blood Center & Transfusion Unit</h2>
            <p className="text-xs text-slate-500 mt-1">
              For licensed blood centers, trauma hospitals, and regional component preparation labs. Connect to the RAKTARA live cold-chain network.
            </p>
          </div>

          {/* Compliance Banner */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-800">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-slate-900">NABH & CDSCO Standard Framework</div>
                <div className="text-[11px] text-slate-500">Continuous digital cold-chain temperature verification & donor anonymization.</div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Hospital / Transfusion Center Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Apex Regional Trauma & Transfusion Institute"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-raktara-700"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Accreditation Tier *</label>
                <select
                  value={formData.tier}
                  onChange={(e) => setFormData({ ...formData, tier: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                >
                  <option>National Apex Transfusion Hub</option>
                  <option>Regional Blood Transfusion Center (RBTC)</option>
                  <option>District Hospital Blood Storage Center (BSU)</option>
                  <option>Accredited Specialty Trauma Facility</option>
                  <option>Charitable / Red Cross Transfusion Center</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Drug License Number *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. DL-NBTS-2026-0418"
                  value={formData.licenseNo}
                  onChange={(e) => setFormData({ ...formData, licenseNo: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Street Address & Campus Block *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Medical Enclave, Trauma Bay Block"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-raktara-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Timing Status</label>
                <select
                  value={formData.timing}
                  onChange={(e) => setFormData({ ...formData, timing: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                >
                  <option>24/7 Transfusion Active</option>
                  <option>08:00 AM - 08:00 PM</option>
                  <option>09:00 AM - 05:00 PM</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">State / Region</label>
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
                <label className="block text-xs font-bold text-slate-700 mb-1">District</label>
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

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Pincode</label>
                <input
                  type="text"
                  maxLength={6}
                  value={formData.pincode}
                  onChange={(e) => setFormData({ ...formData, pincode: e.target.value.replace(/\D/g, '') })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Emergency Switchboard *</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 11 2658 0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Official Relay Toll-Free</label>
                <input
                  type="text"
                  value={formData.helpline}
                  onChange={(e) => setFormData({ ...formData, helpline: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Transfusion Unit Email</label>
                <input
                  type="email"
                  placeholder="transfusion@hospital.org"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                />
              </div>
            </div>

            {/* Technical Capability Specs */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <Thermometer className="w-3.5 h-3.5 text-raktara-700" />
                <span>Cold-Chain Telemetry & Apheresis Infrastructure</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="block text-[11px] text-slate-500 mb-1">Apheresis Separation Suites</label>
                  <select
                    value={formData.apheresisSuites}
                    onChange={(e) => setFormData({ ...formData, apheresisSuites: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                  >
                    <option value={1}>1 Apheresis Machine</option>
                    <option value={2}>2 Dedicated Suites</option>
                    <option value={3}>3 Suites (Regional Hub)</option>
                    <option value={4}>4+ High-Throughput Suites</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-slate-500 mb-1">Rapid Transit Radius</label>
                  <select
                    value={formData.transitRadiusKm}
                    onChange={(e) => setFormData({ ...formData, transitRadiusKm: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                  >
                    <option value={15}>15 km (Inner City Core)</option>
                    <option value={25}>25 km (Metro Standard)</option>
                    <option value={40}>40 km (Regional Perimeter)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-slate-500 mb-1">Cold-Chain Monitor</label>
                  <input
                    type="text"
                    disabled
                    value={formData.coldChainTemp}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-slate-100 text-emerald-700 font-mono font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <span>Complete Facility Verification & Connect Grid</span>
                <Sparkles className="w-4 h-4 text-rose-300" />
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
