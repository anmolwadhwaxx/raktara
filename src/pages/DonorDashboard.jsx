import React, { useState } from 'react';
import { 
  Heart, 
  Award, 
  Calendar, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  Printer, 
  Sparkles, 
  AlertTriangle,
  Truck,
  Apple,
  Ticket,
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const DonorDashboard = ({ setCurrentView, onOpenEmergencyModal, onOpenTracker }) => {
  const { currentUser, emergencyRequests, bookedSlots, cancelBookedSlot } = useAuth();
  const [isAvailable, setIsAvailable] = useState(true);
  const [respondedRequests, setRespondedRequests] = useState({});

  if (!currentUser) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-800">Please Sign In First</h2>
        <p className="text-xs text-slate-500">Sign in with evaluation credentials to access your donor workspace.</p>
        <button
          onClick={() => setCurrentView('login')}
          className="px-6 py-2.5 rounded-xl bg-raktara-700 text-white font-bold text-xs"
        >
          Go to Sign In Portal
        </button>
      </div>
    );
  }

  const handleRespondToEmergency = (reqId) => {
    setRespondedRequests(prev => ({
      ...prev,
      [reqId]: true
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Verified Lifesaver
            </span>
            <span className="text-xs font-mono text-slate-500">ID: {currentUser.donorId || 'RAKTARA-PASSPORT-8492'}</span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight mt-1.5 font-display">
            Welcome, {currentUser.name}
          </h1>
          <p className="text-xs text-slate-500">
            RAKTARA Lifeline Passport • {currentUser.city || 'New Delhi'}, {currentUser.state || 'Delhi NCR'}
          </p>
        </div>

        {/* Emergency Availability Toggle */}
        <div className="flex items-center gap-3 bg-white p-2.5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-right">
            <div className="text-xs font-bold text-slate-900">
              {isAvailable ? 'Active for Emergency SOS' : 'Alerts Paused'}
            </div>
            <div className="text-[10px] text-slate-400 font-mono">Radius: {currentUser.searchRadius || '25 km'}</div>
          </div>
          <button
            onClick={() => setIsAvailable(!isAvailable)}
            className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
              isAvailable ? 'bg-emerald-500' : 'bg-slate-300'
            }`}
          >
            <div className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${
              isAvailable ? 'translate-x-6' : 'translate-x-0'
            }`} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Digital Blood Passport & Deferral Engine */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* RAKTARA Digital Blood Passport */}
          <div className="rounded-3xl bg-gradient-to-tr from-obsidian-900 via-obsidian-850 to-raktara-950 text-white p-6 shadow-2xl border border-obsidian-700 relative overflow-hidden">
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
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-mono px-2 py-0.5 rounded-full border border-emerald-500/30 font-bold">
                VERIFIED LIFESAVER
              </span>
            </div>

            <div className="py-5 flex items-center justify-between">
              <div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Voluntary Donor</div>
                <div className="text-xl font-black text-white mt-0.5 font-display">{currentUser.name}</div>
                <div className="text-xs text-slate-400 mt-1 font-mono">{currentUser.donorId || 'RAKTARA-PASSPORT-8492'}</div>
              </div>

              <div className="text-center px-4 py-2 bg-rose-500/20 rounded-2xl border border-rose-500/40">
                <div className="text-[10px] text-rose-300 uppercase font-semibold">Phenotype</div>
                <div className="text-3xl font-black text-rose-400 font-mono">{currentUser.bloodGroup || 'O+'}</div>
              </div>
            </div>

            <div className="pt-3 border-t border-obsidian-700 flex items-center justify-between text-[11px] text-slate-400 font-mono">
              <div>
                <span>Region: </span>
                <strong className="text-white">{currentUser.district || 'South Delhi'}, {currentUser.state || 'Delhi NCR'}</strong>
              </div>
              <button
                onClick={() => window.print()}
                className="text-rose-400 hover:text-white flex items-center gap-1 font-semibold"
              >
                <Printer className="w-3.5 h-3.5" /> Print
              </button>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-3 font-mono">
            <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center shadow-sm">
              <div className="text-2xl font-black text-raktara-700">{currentUser.totalDonations ?? 6}</div>
              <div className="text-[10px] font-semibold text-slate-500 mt-1">Donations Made</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center shadow-sm">
              <div className="text-2xl font-black text-emerald-600">{currentUser.unitsSaved ?? 18}</div>
              <div className="text-[10px] font-semibold text-slate-500 mt-1">Lives Rescued</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center shadow-sm">
              <div className="text-xs font-black text-slate-900 mt-1.5">{currentUser.badge || 'Gold Hero'}</div>
              <div className="text-[10px] font-semibold text-slate-500 mt-1">Honor Tier</div>
            </div>
          </div>

          {/* Automated Deferral & Iron Restoration Engine */}
          <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-rose-50 text-raktara-700">
                  <Apple className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-wide">
                    Deferral & Iron Restoration Status
                  </h4>
                  <p className="text-[11px] text-slate-500">Physiological erythropoiesis calculator</p>
                </div>
              </div>
              <span className="text-[10px] font-mono font-bold bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-full border border-emerald-200">
                CLEARED NOW
              </span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Last whole blood donation logged on <strong>{currentUser.lastDonated || '14 Aug 2026'}</strong>. Your hemoglobin and ferritin iron stores are fully replenished. You are medically cleared for whole blood or platelet apheresis today.
            </p>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 text-[11px] text-slate-600 space-y-1">
              <strong className="text-slate-800 block">Iron Recovery Guidance:</strong>
              <div>• Consume dietary heme iron (lentils, spinach, raisins) paired with Vitamin C.</div>
              <div>• Maintain oral hydration (500ml water 30 mins prior to donation).</div>
            </div>
          </div>

        </div>

        {/* Right Column: Booked 30-Min Slot Passes & Urgent SOS Queue */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Confirmed Appointment Slot Passes */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-rose-50 text-raktara-700">
                  <Ticket className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm font-display">My Booked Donation Passes</h3>
                  <p className="text-[11px] text-slate-500">Staggered arrival passes for scheduled community drives</p>
                </div>
              </div>
              <button
                onClick={() => setCurrentView('camps')}
                className="text-xs font-bold text-raktara-700 hover:underline"
              >
                Browse Drives &rarr;
              </button>
            </div>

            {bookedSlots.length === 0 ? (
              <p className="text-xs text-slate-500 py-3 text-center">
                You have not booked any arrival slots yet. Explore upcoming community drives to reserve your slot.
              </p>
            ) : (
              <div className="space-y-3">
                {bookedSlots.map((slot) => (
                  <div
                    key={slot.passId}
                    className="p-4 rounded-2xl bg-gradient-to-r from-rose-50/50 via-white to-slate-50 border border-rose-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-slate-900">{slot.driveTitle}</span>
                        <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                          PASS CONFIRMED
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-600 flex items-center gap-2 mt-1">
                        <Clock className="w-3.5 h-3.5 text-raktara-700" />
                        <strong className="font-mono text-slate-900">{slot.slotTime}</strong>
                        <span>• {slot.date}</span>
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5 font-mono">
                        Pass Code: <strong className="text-slate-800">{slot.passId}</strong> • {slot.venue}
                      </div>
                    </div>

                    <button
                      onClick={() => cancelBookedSlot(slot.passId)}
                      className="text-[11px] text-slate-400 hover:text-rose-700 font-semibold underline"
                    >
                      Release Slot
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Active Emergency Patient Requisitions */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-rose-100 text-raktara-700">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm font-display">Nearby Emergency Requisitions</h3>
                  <p className="text-[11px] text-slate-500">Matching your phenotype ({currentUser.bloodGroup || 'O+'})</p>
                </div>
              </div>
              <span className="text-xs font-mono font-bold text-raktara-700 bg-rose-50 px-2.5 py-1 rounded-full">
                {emergencyRequests.length} Active Requisitions
              </span>
            </div>

            <div className="space-y-3">
              {emergencyRequests.map((req) => {
                const hasResponded = respondedRequests[req.id];

                return (
                  <div
                    key={req.id}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-xs font-mono">{req.patientIdentifier}</span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-black bg-rose-100 text-rose-900">
                            {req.bloodGroup} • {req.component} ({req.units}u)
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          <span>{req.hospital}, {req.city}</span>
                        </p>
                      </div>

                      <span className="text-[10px] font-mono font-bold text-rose-700 bg-rose-100 px-2 py-0.5 rounded-full">
                        {req.urgency}
                      </span>
                    </div>

                    <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
                      <button
                        onClick={() => onOpenTracker(req.id)}
                        className="text-cyan-700 hover:text-cyan-800 text-[11px] font-bold flex items-center gap-1 font-mono"
                      >
                        <Truck className="w-3 h-3 text-cyan-600" />
                        <span>View Dispatch Timeline ({req.status})</span>
                      </button>

                      {hasResponded ? (
                        <span className="font-bold text-emerald-700 flex items-center gap-1 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Mobilized Responder
                        </span>
                      ) : (
                        <button
                          onClick={() => handleRespondToEmergency(req.id)}
                          className="px-4 py-1.5 rounded-xl bg-raktara-700 hover:bg-raktara-800 text-white font-bold text-xs shadow-sm transition-all"
                        >
                          I Can Respond &rarr;
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
