import React, { useState, useMemo } from 'react';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Building2, 
  Phone, 
  CheckCircle2, 
  PlusCircle, 
  Gift, 
  Search,
  Ticket,
  Sparkles
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { INDIAN_STATES_DISTRICTS } from '../data/statesAndDistricts';

export const CampsPage = ({ setCurrentView }) => {
  const { t } = useLanguage();
  const { camps, bookedSlots, bookSlotForDrive, cancelBookedSlot } = useAuth();

  const [selectedState, setSelectedState] = useState('All');
  const [selectedDistrict, setSelectedDistrict] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDriveSlotsModal, setActiveDriveSlotsModal] = useState(null);
  const [justBookedPass, setJustBookedPass] = useState(null);

  const availableDistricts = useMemo(() => {
    if (selectedState === 'All' || !INDIAN_STATES_DISTRICTS[selectedState]) {
      return [];
    }
    return INDIAN_STATES_DISTRICTS[selectedState];
  }, [selectedState]);

  const filteredCamps = useMemo(() => {
    return camps.filter((camp) => {
      if (selectedState !== 'All' && camp.state !== selectedState) return false;
      if (selectedDistrict !== 'All' && camp.district !== selectedDistrict) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = camp.title.toLowerCase().includes(q);
        const matchesOrg = camp.organization.toLowerCase().includes(q);
        const matchesVenue = camp.venue.toLowerCase().includes(q);
        const matchesCity = camp.city.toLowerCase().includes(q);
        if (!matchesTitle && !matchesOrg && !matchesVenue && !matchesCity) return false;
      }

      return true;
    });
  }, [camps, selectedState, selectedDistrict, searchQuery]);

  const handleBookSlot = (drive, slotTime) => {
    const pass = bookSlotForDrive(drive, slotTime);
    setJustBookedPass(pass);
    setActiveDriveSlotsModal(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-rose-100 text-raktara-900 border border-rose-200">
              Community Outreach Grid
            </span>
            <span className="text-xs text-slate-500 font-mono">• 30-Minute Staggered Booking</span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight mt-2 font-display">
            {t.drives.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            {t.drives.subtitle}
          </p>
        </div>

        <button
          onClick={() => setCurrentView('camp-register')}
          className="px-5 py-3 rounded-2xl bg-raktara-700 hover:bg-raktara-800 text-white text-xs font-bold flex items-center gap-2 shadow-glow-ruby transition-all transform active:scale-95"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Host a Corporate / College Drive</span>
        </button>
      </div>

      {/* Confirmed Booking Toast Banner */}
      {justBookedPass && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-in fade-in">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-white flex items-center justify-center">
              <Ticket className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-xs text-emerald-950">
                Slot Confirmed: {justBookedPass.slotTime} ({justBookedPass.date})
              </div>
              <div className="text-[11px] text-emerald-800">
                Pass ID: <strong className="font-mono">{justBookedPass.passId}</strong> at {justBookedPass.venue}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentView('donor-dashboard')}
              className="px-3.5 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold"
            >
              View in My Passport &rarr;
            </button>
            <button
              onClick={() => setJustBookedPass(null)}
              className="text-xs text-emerald-700 hover:underline px-2"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Filter Row */}
      <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              {t.drives.filterState}
            </label>
            <select
              value={selectedState}
              onChange={(e) => {
                setSelectedState(e.target.value);
                setSelectedDistrict('All');
              }}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-rose-500/20"
            >
              <option value="All">All Regions</option>
              {Object.keys(INDIAN_STATES_DISTRICTS).map(st => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              {t.drives.filterDistrict}
            </label>
            <select
              disabled={selectedState === 'All'}
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-rose-500/20 disabled:bg-slate-100 disabled:text-slate-400"
            >
              <option value="All">All Districts</option>
              {availableDistricts.map(dt => (
                <option key={dt} value={dt}>{dt}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Search by Venue / Organizer
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder={t.drives.searchCamp}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-raktara-700"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Drives Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs text-slate-500 font-semibold px-1">
          <span>Found {filteredCamps.length} Scheduled Mobilization Drives</span>
          <span className="font-mono">Time-Slot Capacity Monitored</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCamps.map((camp) => {
            const progressPercent = Math.min(100, Math.round((camp.registeredDonors / camp.targetUnits) * 100));
            const hasUserBooked = bookedSlots.some(s => s.driveId === camp.id);

            return (
              <div
                key={camp.id}
                className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-raktara-700">
                      {camp.date}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500 font-mono bg-slate-100 px-2.5 py-0.5 rounded-full">
                      {camp.city}, {camp.state}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-black text-slate-900 leading-snug">
                      {camp.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 flex items-center gap-1.5 font-medium">
                      <Building2 className="w-3.5 h-3.5 text-raktara-700 shrink-0" />
                      <span>{camp.organization}</span>
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="font-semibold text-slate-700 font-mono">{camp.time}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                      <span>{camp.venue}, {camp.campus}</span>
                    </div>
                  </div>

                  {/* Registered Donors Progress Bar */}
                  <div className="space-y-1.5 pt-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-600 font-mono">{camp.registeredDonors} Slots Reserved</span>
                      <span className="text-slate-400 font-mono">Target: {camp.targetUnits} {t.drives.units}</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-raktara-700 transition-all duration-300"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Perks Tags */}
                  {camp.donorPerks && (
                    <div className="flex flex-wrap gap-1 pt-1">
                      {camp.donorPerks.map((perk, idx) => (
                        <span key={idx} className="bg-rose-50 text-rose-900 text-[10px] font-semibold px-2 py-0.5 rounded-md flex items-center gap-1">
                          <Gift className="w-2.5 h-2.5 text-raktara-700" />
                          <span>{perk}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Bottom Actions */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <a
                    href={`tel:${camp.contactRelay}`}
                    className="p-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
                    title={`Contact Coordinator (${camp.contactRelay})`}
                  >
                    <Phone className="w-4 h-4 text-slate-600" />
                  </a>

                  <button
                    onClick={() => setActiveDriveSlotsModal(camp)}
                    className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5 ${
                      hasUserBooked
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold'
                        : 'bg-raktara-700 hover:bg-raktara-800 text-white shadow-glow-ruby'
                    }`}
                  >
                    {hasUserBooked ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Appointment Booked (Change)</span>
                      </>
                    ) : (
                      <>
                        <Ticket className="w-4 h-4" />
                        <span>{t.drives.bookSlotBtn}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 30-Minute Slot Booking Modal */}
      {activeDriveSlotsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian-900/70 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 space-y-5">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold bg-rose-50 text-raktara-700 px-2 py-0.5 rounded-full">
                  Staggered Arrival Protocol
                </span>
                <h3 className="text-lg font-black text-slate-900 mt-1">
                  Select a 30-Minute Arrival Window
                </h3>
                <p className="text-xs text-slate-500">{activeDriveSlotsModal.title}</p>
              </div>
              <button
                onClick={() => setActiveDriveSlotsModal(null)}
                className="text-slate-400 hover:text-slate-700"
              >
                ✕
              </button>
            </div>

            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {activeDriveSlotsModal.slots.map((slot) => {
                const isFull = slot.booked >= slot.capacity;
                const isCurrentBooking = bookedSlots.some(s => s.driveId === activeDriveSlotsModal.id && s.slotTime === slot.time);

                return (
                  <div
                    key={slot.id}
                    className={`p-3 rounded-2xl border flex items-center justify-between text-xs transition-all ${
                      isCurrentBooking
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-bold'
                        : isFull
                        ? 'bg-slate-50 border-slate-200 text-slate-400 opacity-60'
                        : 'bg-white border-slate-200 hover:border-raktara-700 hover:bg-rose-50/40 text-slate-800'
                    }`}
                  >
                    <div>
                      <div className="font-mono font-bold text-sm">{slot.time}</div>
                      <div className="text-[11px] text-slate-500">
                        {slot.capacity - slot.booked} of {slot.capacity} Donor Slots Available
                      </div>
                    </div>

                    <button
                      disabled={isFull}
                      onClick={() => handleBookSlot(activeDriveSlotsModal, slot.time)}
                      className={`px-4 py-1.5 rounded-xl font-bold text-xs transition-all ${
                        isCurrentBooking
                          ? 'bg-emerald-600 text-white'
                          : isFull
                          ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                          : 'bg-raktara-700 hover:bg-raktara-800 text-white'
                      }`}
                    >
                      {isCurrentBooking ? 'Selected' : isFull ? 'Slot Full' : 'Book Window'}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 text-center text-[11px] text-slate-500 border-t border-slate-100">
              Arrival slots maintain smooth cold-chain collection and eliminate physical queues.
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
