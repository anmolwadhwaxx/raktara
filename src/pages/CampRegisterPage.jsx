import React, { useState } from 'react';
import { 
  Calendar, 
  Building2, 
  MapPin, 
  Phone, 
  Users, 
  CheckCircle, 
  ArrowLeft,
  Clock,
  Sparkles,
  Heart,
  ShieldCheck,
  Award,
  Truck
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { INDIAN_STATES_DISTRICTS } from '../data/statesAndDistricts';

export const CampRegisterPage = ({ setCurrentView }) => {
  const { addNewCamp } = useAuth();
  const [submitted, setSubmitted] = useState(false);
  const [createdCamp, setCreatedCamp] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    organization: '',
    date: 'Dec 12, 2026',
    time: '09:00 AM - 04:00 PM',
    venue: '',
    address: '',
    city: 'New Delhi',
    state: 'Delhi NCR',
    district: 'Central Delhi',
    contactPerson: '',
    phone: '',
    email: '',
    targetUnits: 120,
    slotInterval: '30 mins',
    maxPerSlot: 15,
    perks: ['Digital Blood Passport QR', 'Nutritional Refreshment Kit', 'Clinical Donor Certificate']
  });

  const availableDistricts = INDIAN_STATES_DISTRICTS[formData.state] || [
    "Central Delhi", "South Delhi", "North Delhi", "East Delhi", "West Delhi", "Gurugram", "Noida"
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.organization || !formData.venue || !formData.phone) {
      alert("Please complete the required drive details.");
      return;
    }

    // Auto-generate 30-minute structured slots based on timing
    const slots = [
      { id: "s1", time: "09:00 AM - 09:30 AM", capacity: formData.maxPerSlot, booked: 0 },
      { id: "s2", time: "09:30 AM - 10:00 AM", capacity: formData.maxPerSlot, booked: 0 },
      { id: "s3", time: "10:00 AM - 10:30 AM", capacity: formData.maxPerSlot, booked: 0 },
      { id: "s4", time: "10:30 AM - 11:00 AM", capacity: formData.maxPerSlot, booked: 0 },
      { id: "s5", time: "11:00 AM - 11:30 AM", capacity: formData.maxPerSlot, booked: 0 },
      { id: "s6", time: "11:30 AM - 12:00 PM", capacity: formData.maxPerSlot, booked: 0 },
      { id: "s7", time: "01:00 PM - 01:30 PM", capacity: formData.maxPerSlot, booked: 0 },
      { id: "s8", time: "01:30 PM - 02:00 PM", capacity: formData.maxPerSlot, booked: 0 }
    ];

    const result = addNewCamp({
      ...formData,
      slots,
      status: "Upcoming",
      registeredDonors: 0
    });

    setCreatedCamp(result);
    setSubmitted(true);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <button
        onClick={() => setCurrentView('camps')}
        className="text-xs font-bold text-slate-500 hover:text-slate-900 flex items-center gap-1.5 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Community Drives
      </button>

      {submitted && createdCamp ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center space-y-6 shadow-xl animate-in fade-in">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle className="w-10 h-10" />
          </div>
          
          <div className="space-y-1">
            <div className="text-xs font-mono font-bold text-raktara-700 bg-rose-50 px-3 py-1 rounded-full inline-block border border-rose-200">
              REFERENCE CODE: {createdCamp.id.toUpperCase()}
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight mt-2">
              Voluntary Lifeline Drive Scheduled!
            </h2>
            <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
              Your blood drive has been registered in the RAKTARA National Drive Network. Regional accredited blood centers and certified mobile phlebotomy units have been assigned.
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 text-left text-xs space-y-2.5 max-w-md mx-auto">
            <div className="flex justify-between">
              <span className="text-slate-400">Drive Title:</span>
              <strong className="text-slate-900">{createdCamp.title}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Host Organization:</span>
              <strong className="text-slate-900">{createdCamp.organization}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Date & Schedule:</span>
              <strong className="text-slate-900">{createdCamp.date} ({createdCamp.time})</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Target Goal:</span>
              <strong className="text-raktara-700">{createdCamp.targetUnits} Units (~{createdCamp.targetUnits * 3} Lives Impacted)</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Venue:</span>
              <strong className="text-slate-900 truncate max-w-[200px]">{createdCamp.venue}, {createdCamp.city}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Appointment Slots:</span>
              <strong className="text-emerald-700">8 Pre-Scheduled 30-min Windows</strong>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 justify-center pt-2">
            <button
              onClick={() => setCurrentView('camps')}
              className="px-6 py-3 rounded-2xl bg-raktara-700 hover:bg-raktara-800 text-white font-bold text-xs shadow-lg shadow-rose-900/20 transition-all"
            >
              View in Drives Directory &rarr;
            </button>
            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  title: '',
                  organization: '',
                  date: 'Dec 12, 2026',
                  time: '09:00 AM - 04:00 PM',
                  venue: '',
                  address: '',
                  city: 'New Delhi',
                  state: 'Delhi NCR',
                  district: 'Central Delhi',
                  contactPerson: '',
                  phone: '',
                  email: '',
                  targetUnits: 120,
                  slotInterval: '30 mins',
                  maxPerSlot: 15,
                  perks: ['Digital Blood Passport QR', 'Nutritional Refreshment Kit', 'Clinical Donor Certificate']
                });
              }}
              className="px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors"
            >
              Schedule Another Drive
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-raktara-800 border border-rose-200 mb-2">
              <Calendar className="w-3.5 h-3.5 text-raktara-700" />
              <span>Community & Corporate Mobilization</span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Host a RAKTARA Lifeline Blood Drive</h2>
            <p className="text-xs text-slate-500 mt-1">
              For corporate campuses, universities, RWAs, and NGOs. We connect your venue with accredited mobile transfusion teams, cold-chain transport, and digital slot booking.
            </p>
          </div>

          {/* Quick Impact Highlight */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-raktara-950 to-obsidian-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-raktara-700 text-white flex items-center justify-center shrink-0">
                <Heart className="w-5 h-5 text-rose-200 fill-rose-200/40" />
              </div>
              <div>
                <div className="text-xs font-bold text-white">Estimated Transfusion Impact</div>
                <div className="text-[11px] text-slate-300">
                  Targeting <strong>{formData.targetUnits} Units</strong> saves up to <strong className="text-rose-300">{formData.targetUnits * 3} critical patient lives</strong>.
                </div>
              </div>
            </div>
            <span className="text-xs font-mono font-bold bg-white/10 px-3 py-1.5 rounded-xl border border-white/10">
              1 Donation = 3 Components
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Lifeline Drive Event Title *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Annual TechPark Voluntary Lifeline Blood Drive 2026"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-raktara-700"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Organizing Body / Corporate CSR *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Infosys Foundation & Rotary Metro"
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-raktara-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Target Units to Collect *
                </label>
                <input
                  type="number"
                  min={25}
                  max={1000}
                  step={5}
                  value={formData.targetUnits}
                  onChange={(e) => setFormData({ ...formData, targetUnits: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-raktara-700 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-raktara-700"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Event Date *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dec 15, 2026"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Operating Hours *</label>
                <input
                  type="text"
                  required
                  placeholder="09:00 AM - 04:00 PM"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Venue Hall / Building / Campus *</label>
              <input
                type="text"
                required
                placeholder="e.g. Innovation Hall, Block C Ground Floor, Sector 62 Campus"
                value={formData.venue}
                onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-raktara-700"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">State / UT</label>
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
                <label className="block text-xs font-bold text-slate-700 mb-1">City / Locality</label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Coordinator Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Kavita Sharma"
                  value={formData.contactPerson}
                  onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Helpline Phone *</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98112 00000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Official Email</label>
                <input
                  type="email"
                  placeholder="drives@organization.org"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                />
              </div>
            </div>

            {/* Time Slot Capacity Planning */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-raktara-700" />
                    <span>30-Minute Slot Capacity Engine</span>
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    Controls crowd flow and minimizes donor wait times with staggered registration windows.
                  </p>
                </div>
                <span className="text-xs font-mono font-bold bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                  {formData.maxPerSlot} Donors / Slot
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-[11px] text-slate-500 mb-1">Slot Duration</label>
                  <select
                    value={formData.slotInterval}
                    onChange={(e) => setFormData({ ...formData, slotInterval: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                  >
                    <option value="30 mins">30 Minutes (Recommended)</option>
                    <option value="45 mins">45 Minutes</option>
                    <option value="60 mins">60 Minutes</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-slate-500 mb-1">Capacity Per Slot</label>
                  <input
                    type="number"
                    min={5}
                    max={50}
                    value={formData.maxPerSlot}
                    onChange={(e) => setFormData({ ...formData, maxPerSlot: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Medical Support Checklist */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-2">
              <span className="font-bold text-slate-900 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>RAKTARA Certified Field Logistics Provided</span>
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600 text-[11px]">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3 h-3 text-emerald-600 shrink-0" />
                  <span>Licensed Phlebotomists & Medical Officers</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3 h-3 text-emerald-600 shrink-0" />
                  <span>Digital Blood Passport QR Check-in</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3 h-3 text-emerald-600 shrink-0" />
                  <span>Cold-Box Biological Specimen Transport</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3 h-3 text-emerald-600 shrink-0" />
                  <span>Post-Donation Refreshment Packs</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-raktara-700 hover:bg-raktara-800 text-white font-black text-xs shadow-lg shadow-rose-900/20 transition-all flex items-center justify-center gap-2"
              >
                <span>Publish Lifeline Drive to National Grid</span>
                <Sparkles className="w-4 h-4 text-rose-200" />
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
