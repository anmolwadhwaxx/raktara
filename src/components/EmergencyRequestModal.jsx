import React, { useState } from 'react';
import { X, AlertTriangle, Send, CheckCircle2, ShieldAlert, Activity, ArrowRight, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { BLOOD_GROUPS, BLOOD_COMPONENTS, INDIAN_STATES_DISTRICTS } from '../data/statesAndDistricts';

export const EmergencyRequestModal = ({ isOpen, onClose, onOpenTracker }) => {
  const { addEmergencyRequest } = useAuth();
  const [submittedReq, setSubmittedReq] = useState(null);

  const [formData, setFormData] = useState({
    patientIdentifier: '',
    bloodGroup: 'O-',
    component: 'Packed Red Blood Cells (PRBC)',
    units: 2,
    hospital: '',
    state: 'Delhi NCR',
    city: 'New Delhi',
    urgency: 'Stat Priority (< 2 Hours)'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.patientIdentifier || !formData.hospital) {
      alert("Please provide the patient case identifier and hospital receiving department.");
      return;
    }

    const created = addEmergencyRequest(formData);
    setSubmittedReq(created);
  };

  const handleReset = () => {
    setSubmittedReq(null);
    setFormData({
      patientIdentifier: '',
      bloodGroup: 'O-',
      component: 'Packed Red Blood Cells (PRBC)',
      units: 2,
      hospital: '',
      state: 'Delhi NCR',
      city: 'New Delhi',
      urgency: 'Stat Priority (< 2 Hours)'
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian-900/70 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-raktara-950 via-raktara-900 to-obsidian-900 text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase bg-rose-500 text-white px-2 py-0.5 rounded-full font-bold">
                  Priority Requisition
                </span>
                <span className="text-xs text-rose-200 font-mono">24x7 Emergency Grid</span>
              </div>
              <h3 className="text-xl font-black text-white mt-0.5">ICU & Emergency Dispatch</h3>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-rose-200 hover:text-white rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 max-h-[75vh] overflow-y-auto">
          {submittedReq ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h4 className="text-2xl font-black text-slate-900">Requisition Broadcast Dispatched!</h4>
                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                  Tracking Code: <strong className="font-mono text-raktara-700">{submittedReq.trackingCode}</strong>. Matching blood centers and certified voluntary donors within 15 km have received the alert.
                </p>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-left text-xs space-y-2 max-w-sm mx-auto">
                <div className="flex justify-between">
                  <span className="text-slate-400">Case Identifier:</span>
                  <strong className="text-slate-900">{submittedReq.patientIdentifier}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Component & Units:</span>
                  <strong className="text-raktara-700">{submittedReq.bloodGroup} • {submittedReq.component} ({submittedReq.units}u)</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Hospital:</span>
                  <strong className="text-slate-900">{submittedReq.hospital}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Priority Tier:</span>
                  <span className="font-semibold text-rose-700">{submittedReq.urgency}</span>
                </div>
              </div>

              <div className="flex gap-3 justify-center pt-3">
                <button
                  onClick={() => {
                    handleReset();
                    if (onOpenTracker) onOpenTracker(submittedReq.id);
                  }}
                  className="px-6 py-2.5 rounded-xl bg-raktara-700 hover:bg-raktara-800 text-white font-bold text-xs shadow-md shadow-rose-900/20 transition-all flex items-center gap-1.5"
                >
                  <span>Open Live Dispatch Tracker</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={handleReset}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors"
                >
                  Dismiss
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Patient Case Identifier / Bed Number *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Case #TR-4082 (ICU Bay 4 / Trauma Surgery)"
                  value={formData.patientIdentifier}
                  onChange={(e) => setFormData({ ...formData, patientIdentifier: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-raktara-700"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Blood Group Required *
                  </label>
                  <select
                    value={formData.bloodGroup}
                    onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-raktara-700 bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                  >
                    {BLOOD_GROUPS.map(bg => (
                      <option key={bg} value={bg}>{bg}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Component Type *
                  </label>
                  <select
                    value={formData.component}
                    onChange={(e) => setFormData({ ...formData, component: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                  >
                    <option value="Packed Red Blood Cells (PRBC)">Packed Red Blood Cells (PRBC)</option>
                    <option value="Single Donor Platelets (SDP)">Single Donor Platelets (SDP)</option>
                    <option value="Fresh Frozen Plasma (FFP)">Fresh Frozen Plasma (FFP)</option>
                    <option value="Cryoprecipitate">Cryoprecipitate</option>
                    <option value="Whole Blood">Whole Blood</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Reserve Units Requested *
                  </label>
                  <select
                    value={formData.units}
                    onChange={(e) => setFormData({ ...formData, units: Number(e.target.value) })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                  >
                    {[1, 2, 3, 4, 5, 6, 8].map(u => (
                      <option key={u} value={u}>{u} {u === 1 ? 'Unit' : 'Units'}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Priority Tier *
                  </label>
                  <select
                    value={formData.urgency}
                    onChange={(e) => setFormData({ ...formData, urgency: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-rose-700 bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                  >
                    <option value="Stat Priority (< 2 Hours)">Stat Priority (&lt; 2 Hours)</option>
                    <option value="Urgent (< 6 Hours)">Urgent (&lt; 6 Hours)</option>
                    <option value="Elective Transfusion (< 24 Hours)">Elective Transfusion (&lt; 24 Hours)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Receiving Medical Facility & Ward *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Apex Regional Trauma Center, Floor 3 Surgery OT"
                  value={formData.hospital}
                  onChange={(e) => setFormData({ ...formData, hospital: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-raktara-700"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    State / Region
                  </label>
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
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    City / Metro Zone
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 px-4 rounded-2xl bg-raktara-700 hover:bg-raktara-800 text-white font-black text-sm shadow-lg shadow-rose-900/20 flex items-center justify-center gap-2 transition-all"
                >
                  <Send className="w-4 h-4" /> Launch Urgent Requisition Broadcast
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
