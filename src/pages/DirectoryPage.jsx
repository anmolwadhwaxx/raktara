import React, { useState, useMemo } from 'react';
import { 
  Search, 
  MapPin, 
  Phone, 
  Clock, 
  ShieldCheck, 
  Compass, 
  Layers, 
  Thermometer, 
  Navigation, 
  CheckCircle2, 
  Activity, 
  Droplet,
  Truck
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { INDIAN_STATES_DISTRICTS, BLOOD_GROUPS, BLOOD_COMPONENTS } from '../data/statesAndDistricts';
import { InteractiveMap } from '../components/InteractiveMap';

export const DirectoryPage = ({ onOpenCompatibilityModal, onOpenEmergencyModal, onOpenTracker }) => {
  const { t } = useLanguage();
  const { bloodBanks } = useAuth();

  const [selectedGroup, setSelectedGroup] = useState('O+');
  const [selectedComponent, setSelectedComponent] = useState('ALL');
  const [selectedState, setSelectedState] = useState('All');
  const [selectedDistrict, setSelectedDistrict] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'map'
  const [userLocation, setUserLocation] = useState(null);
  const [radiusKm, setRadiusKm] = useState(50);
  const [locating, setLocating] = useState(false);

  const availableDistricts = useMemo(() => {
    if (selectedState === 'All' || !INDIAN_STATES_DISTRICTS[selectedState]) {
      return [];
    }
    return INDIAN_STATES_DISTRICTS[selectedState];
  }, [selectedState]);

  const handleUseLocation = () => {
    setLocating(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude
          });
          setLocating(false);
        },
        () => {
          setUserLocation({ lat: 28.6139, lng: 77.2090 });
          setLocating(false);
        },
        { timeout: 5000 }
      );
    } else {
      setUserLocation({ lat: 28.6139, lng: 77.2090 });
      setLocating(false);
    }
  };

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return (R * c).toFixed(1);
  };

  const filteredBanks = useMemo(() => {
    return bloodBanks.filter((bank) => {
      const units = bank.stock[selectedGroup] ?? 0;
      if (inStockOnly && units <= 0) return false;

      if (selectedComponent !== 'ALL') {
        if (!bank.components.includes(selectedComponent)) return false;
      }

      if (selectedState !== 'All' && bank.state !== selectedState) return false;
      if (selectedDistrict !== 'All' && bank.district !== selectedDistrict) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = bank.name.toLowerCase().includes(q);
        const matchesCity = bank.city.toLowerCase().includes(q);
        const matchesCampus = bank.campus.toLowerCase().includes(q);
        if (!matchesName && !matchesCity && !matchesCampus) return false;
      }

      if (userLocation) {
        const dist = parseFloat(
          calculateDistance(userLocation.lat, userLocation.lng, bank.coordinates.lat, bank.coordinates.lng)
        );
        if (dist > radiusKm) return false;
      }

      return true;
    }).sort((a, b) => {
      const stockA = a.stock[selectedGroup] ?? 0;
      const stockB = b.stock[selectedGroup] ?? 0;
      return stockB - stockA;
    });
  }, [bloodBanks, selectedGroup, selectedComponent, selectedState, selectedDistrict, searchQuery, inStockOnly, userLocation, radiusKm]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-rose-100 text-raktara-900 border border-rose-200">
              Component Inventory Grid
            </span>
            <span className="text-xs text-slate-500 font-mono">• 4,900+ Accredited Centers</span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight mt-2 font-display">
            {t.directory.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            {t.directory.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenCompatibilityModal}
            className="px-4 py-2.5 rounded-2xl bg-white hover:bg-rose-50 text-slate-800 text-xs font-bold border border-slate-200 hover:border-rose-300 shadow-sm flex items-center gap-2 transition-all"
          >
            <Activity className="w-4 h-4 text-raktara-700" />
            <span>{t.directory.compatibilityBtn}</span>
          </button>

          <button
            onClick={onOpenEmergencyModal}
            className="px-4 py-2.5 rounded-2xl bg-raktara-700 text-white text-xs font-bold hover:bg-raktara-800 shadow-glow-ruby flex items-center gap-2 transition-all"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>ICU Emergency SOS</span>
          </button>
        </div>
      </div>

      {/* Filter Matrix Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-6">
        
        {/* Blood group selection pills */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {t.directory.selectBloodGroup}
            </label>
            <span className="text-xs text-slate-500 font-mono">
              Filtering for Phenotype: <strong className="text-raktara-700">{selectedGroup}</strong>
            </span>
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
            {BLOOD_GROUPS.map((bg) => (
              <button
                key={bg}
                onClick={() => setSelectedGroup(bg)}
                className={`py-3 rounded-2xl font-black text-sm transition-all border ${
                  selectedGroup === bg
                    ? 'bg-raktara-700 text-white border-raktara-700 shadow-glow-ruby scale-105'
                    : 'bg-slate-50 hover:bg-rose-50 text-slate-700 border-slate-200 hover:border-rose-300'
                }`}
              >
                {bg}
              </button>
            ))}
          </div>
        </div>

        {/* Component Type Selector Row */}
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
            {t.directory.selectComponent}
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
            <button
              onClick={() => setSelectedComponent('ALL')}
              className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                selectedComponent === 'ALL'
                  ? 'bg-obsidian-900 text-white border-obsidian-900 shadow-sm'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              All Components
            </button>
            {Object.entries(BLOOD_COMPONENTS).map(([key, item]) => (
              <button
                key={key}
                onClick={() => setSelectedComponent(key)}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all text-left ${
                  selectedComponent === key
                    ? 'bg-raktara-700 text-white border-raktara-700 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-rose-50 hover:border-rose-200'
                }`}
              >
                <div className="truncate">{item.short}</div>
                <div className="text-[10px] opacity-75 font-mono">{item.temp}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Dropdowns & Search Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              {t.directory.selectState}
            </label>
            <select
              value={selectedState}
              onChange={(e) => {
                setSelectedState(e.target.value);
                setSelectedDistrict('All');
              }}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs bg-white text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-rose-500/20"
            >
              <option value="All">All Regions</option>
              {Object.keys(INDIAN_STATES_DISTRICTS).map(st => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              {t.directory.selectDistrict}
            </label>
            <select
              disabled={selectedState === 'All'}
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs bg-white text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-rose-500/20 disabled:bg-slate-100 disabled:text-slate-400"
            >
              <option value="All">{t.directory.allDistricts}</option>
              {availableDistricts.map(dt => (
                <option key={dt} value={dt}>{dt}</option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Search by Facility Name, Trauma Center, or Campus
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder={t.directory.searchHospital}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-raktara-700"
              />
            </div>
          </div>
        </div>

        {/* View Mode & Geolocation Row */}
        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={handleUseLocation}
              disabled={locating}
              className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all ${
                userLocation
                  ? 'bg-rose-50 border-rose-200 text-raktara-700'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Compass className={`w-3.5 h-3.5 ${locating ? 'animate-spin' : ''}`} />
              <span>{userLocation ? 'Location Active' : t.directory.useLocation}</span>
            </button>

            <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="rounded border-slate-300 text-raktara-700 focus:ring-rose-500/20 w-4 h-4"
              />
              <span>{t.directory.inStockOnly}</span>
            </label>
          </div>

          <div className="flex items-center bg-slate-100 p-1 rounded-2xl">
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                viewMode === 'list'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {t.directory.listView}
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                viewMode === 'map'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {t.directory.mapView}
            </button>
          </div>
        </div>

      </div>

      {/* Main Content Area: Map View vs List View */}
      {viewMode === 'map' ? (
        <InteractiveMap
          bloodBanks={filteredBanks}
          selectedGroup={selectedGroup}
        />
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 font-semibold px-1">
            <span>Displaying {filteredBanks.length} Accredited Transfusion Facilities</span>
            <span className="font-mono">Real-time Reserve Telemetry</span>
          </div>

          {filteredBanks.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 space-y-3">
              <Droplet className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="text-base font-bold text-slate-800">No facilities match the active filter criteria</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Try selecting "All Components", expanding the search radius, or clearing query filters.
              </p>
              <button
                onClick={() => {
                  setSelectedState('All');
                  setSelectedDistrict('All');
                  setSelectedComponent('ALL');
                  setSearchQuery('');
                  setInStockOnly(false);
                }}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredBanks.map((bank) => {
                const stockCount = bank.stock[selectedGroup] ?? 0;
                const isAvailable = stockCount > 0;
                const distance = userLocation 
                  ? calculateDistance(userLocation.lat, userLocation.lng, bank.coordinates.lat, bank.coordinates.lng)
                  : null;

                return (
                  <div
                    key={bank.id}
                    className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      
                      {/* Tier & Accreditation Header */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-800 font-mono">
                            {bank.tier}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" /> {bank.accreditation}
                          </span>
                        </div>

                        {distance && (
                          <span className="text-[11px] font-mono font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md">
                            {distance} km radius
                          </span>
                        )}
                      </div>

                      {/* Facility Name & Location */}
                      <div>
                        <h3 className="text-base font-black text-slate-900 leading-snug">
                          {bank.name}
                        </h3>
                        <p className="text-xs text-slate-500 mt-1 flex items-start gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                          <span>{bank.campus}, {bank.city}, {bank.district}, {bank.state} - {bank.pincode}</span>
                        </p>
                      </div>

                      {/* Prominent Component Reserve Gauge */}
                      <div className={`p-3.5 rounded-2xl border flex items-center justify-between ${
                        isAvailable 
                          ? 'bg-rose-50/70 border-rose-200 text-slate-900' 
                          : 'bg-slate-50 border-slate-200 text-slate-400'
                      }`}>
                        <div>
                          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">
                            {selectedGroup} Reserve Units
                          </div>
                          <div className="text-2xl font-black text-raktara-700 mt-0.5 font-mono">
                            {stockCount} <span className="text-xs font-semibold text-slate-600">{t.directory.unitsAvailable}</span>
                          </div>
                        </div>

                        <div className="text-right space-y-1">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase ${
                            isAvailable ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                          }`}>
                            {isAvailable ? 'Reserve Stable' : 'Buffer Depleted'}
                          </span>
                          <div className="text-[10px] text-slate-500 font-mono flex items-center justify-end gap-1">
                            <Thermometer className="w-3 h-3 text-emerald-600" />
                            <span>{bank.coldChainTemp}</span>
                          </div>
                        </div>
                      </div>

                      {/* Phenotype Grid */}
                      <div className="grid grid-cols-4 sm:grid-cols-8 gap-1 text-center font-mono">
                        {BLOOD_GROUPS.map((bg) => (
                          <div 
                            key={bg} 
                            className={`p-1.5 rounded-lg border text-[11px] ${
                              bg === selectedGroup 
                                ? 'bg-raktara-700 text-white border-raktara-700 font-black' 
                                : 'bg-slate-50 border-slate-100 text-slate-600'
                            }`}
                          >
                            <div className="text-[9px] opacity-75">{bg}</div>
                            <div className="font-bold">{bank.stock[bg]}</div>
                          </div>
                        ))}
                      </div>

                      {/* Components tags */}
                      <div className="flex flex-wrap gap-1 text-[10px] text-slate-600 pt-1 font-mono">
                        {bank.components.map((comp) => (
                          <span key={comp} className="bg-slate-100 px-2 py-0.5 rounded font-semibold text-slate-700">
                            {comp}
                          </span>
                        ))}
                      </div>

                    </div>

                    {/* Bottom Actions */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                      <div className="text-xs text-slate-500 flex items-center gap-1 font-mono">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>{bank.timing}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <a
                          href={`tel:${bank.helpline}`}
                          className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-sm"
                        >
                          <Phone className="w-3.5 h-3.5 text-rose-400" />
                          <span>Dispatch Relay</span>
                        </a>

                        <a
                          href={`https://maps.google.com/?q=${encodeURIComponent(bank.name + ' ' + bank.campus)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                          title="Open Campus Route"
                        >
                          <Navigation className="w-4 h-4 text-slate-600" />
                        </a>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

    </div>
  );
};
