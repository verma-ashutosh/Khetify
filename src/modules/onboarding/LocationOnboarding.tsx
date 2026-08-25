import React, { useState } from 'react';
import { useApp } from '../../state/AppContext';
import { Location } from '../../models/types';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { MapPin, Navigation, Search, Map as MapIcon, ArrowRight, Check } from 'lucide-react';

interface LocationOnboardingProps {
  onSelectLocation: (loc: Location) => void;
  onBack: () => void;
}

export const LocationOnboarding: React.FC<LocationOnboardingProps> = ({ onSelectLocation, onBack }) => {
  const { locations, selectedLocation, t } = useApp();

  const [activeTab, setActiveTab] = useState<'search' | 'current' | 'map'>('search');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedMapLoc, setSelectedMapLoc] = useState<Location>(selectedLocation);
  const [locating, setLocating] = useState<boolean>(false);

  // Filter location dataset by village, town, district or pincode
  const filteredLocations = locations.filter((loc) => {
    const q = searchQuery.toLowerCase();
    return (
      loc.name.toLowerCase().includes(q) ||
      (loc.village && loc.village.toLowerCase().includes(q)) ||
      loc.district.toLowerCase().includes(q) ||
      loc.pincode.includes(q)
    );
  });

  const handleUseCurrentLocation = () => {
    setLocating(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocating(false);
          // Match nearest demo location
          const userLoc: Location = {
            id: `loc-custom-${Date.now()}`,
            name: `Rajgangpur, Sundargarh, Odisha`,
            village: 'Rajgangpur',
            district: 'Sundargarh',
            state: 'Odisha',
            pincode: '770017',
            lat: pos.coords.latitude,
            lng: pos.coords.longitude
          };
          onSelectLocation(userLoc);
        },
        () => {
          setLocating(false);
          // Graceful fallback to Rajgangpur, Sundargarh
          onSelectLocation(locations[0]);
        },
        { timeout: 3000 }
      );
    } else {
      setLocating(false);
      onSelectLocation(locations[0]);
    }
  };

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto space-y-6 animate-in fade-in duration-300">
      
      <button onClick={onBack} className="text-xs font-semibold text-[#36513D] hover:underline">
        ← {t('location.changeBtn')}
      </button>

      <div className="space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-[#EBF2EC] text-[#36513D] flex items-center justify-center">
          <MapPin className="w-6 h-6 text-[#F2A33C]" />
        </div>
        <h1 className="text-2xl font-extrabold text-[#273C2D]">{t('location.title')}</h1>
        <p className="text-xs text-slate-600 leading-relaxed">{t('location.subtitle')}</p>
      </div>

      {/* 3 Location Method Selector Tabs */}
      <div className="grid grid-cols-3 gap-2 bg-slate-200/70 p-1.5 rounded-2xl text-xs font-bold">
        <button
          type="button"
          onClick={() => setActiveTab('search')}
          className={`py-2 px-1 rounded-xl transition flex items-center justify-center gap-1 ${
            activeTab === 'search' ? 'bg-white text-[#36513D] shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Search className="w-3.5 h-3.5" />
          <span>Search</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('current')}
          className={`py-2 px-1 rounded-xl transition flex items-center justify-center gap-1 ${
            activeTab === 'current' ? 'bg-white text-[#36513D] shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Navigation className="w-3.5 h-3.5 text-[#F2A33C]" />
          <span>GPS</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('map')}
          className={`py-2 px-1 rounded-xl transition flex items-center justify-center gap-1 ${
            activeTab === 'map' ? 'bg-white text-[#36513D] shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <MapIcon className="w-3.5 h-3.5" />
          <span>Map</span>
        </button>
      </div>

      {/* Option 1: Search village / PIN */}
      {activeTab === 'search' && (
        <Card padding="md" className="space-y-4 border-slate-200 shadow-soft bg-white">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('location.searchPlaceholder')}
              className="w-full pl-10 pr-4 py-3 text-xs font-semibold text-slate-800 bg-slate-50 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#36513D]"
            />
          </div>

          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {filteredLocations.map((loc) => (
              <button
                key={loc.id}
                type="button"
                onClick={() => onSelectLocation(loc)}
                className="w-full text-left p-3 rounded-xl border border-slate-200 hover:border-[#36513D] hover:bg-[#EBF2EC]/50 transition flex items-center justify-between group touch-target"
              >
                <div>
                  <p className="text-xs font-extrabold text-slate-900">{loc.name}</p>
                  <p className="text-[11px] text-slate-500">
                    District: {loc.district} • PIN: {loc.pincode}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#36513D] group-hover:translate-x-1 transition" />
              </button>
            ))}
          </div>
        </Card>
      )}

      {/* Option 2: Use Current Location */}
      {activeTab === 'current' && (
        <Card padding="lg" className="space-y-4 border-slate-200 shadow-soft bg-white text-center">
          <div className="w-16 h-16 rounded-full bg-amber-100 text-[#F2A33C] flex items-center justify-center mx-auto active-pulse">
            <Navigation className="w-8 h-8 stroke-[2.5]" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-slate-900">{t('location.useCurrent')}</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
              Detect your farm coordinates automatically via mobile device GPS
            </p>
          </div>

          <Button
            fullWidth
            size="lg"
            variant="accent"
            loading={locating}
            icon={<Navigation className="w-5 h-5" />}
            onClick={handleUseCurrentLocation}
          >
            {t('location.currentLocBtn')}
          </Button>
        </Card>
      )}

      {/* Option 3: Interactive Pin Map */}
      {activeTab === 'map' && (
        <Card padding="none" className="border-slate-200 shadow-soft bg-white overflow-hidden space-y-0">
          <div className="relative h-64 bg-slate-800 flex items-center justify-center overflow-hidden">
            {/* Visual Simulated Map Canvas */}
            <div className="absolute inset-0 bg-cover bg-center opacity-60 bg-[url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&auto=format&fit=crop&q=80')]" />
            
            <div className="relative z-10 text-center space-y-2 p-4">
              <div className="w-12 h-12 rounded-full bg-[#36513D] text-white flex items-center justify-center mx-auto shadow-2xl animate-bounce">
                <MapPin className="w-7 h-7 text-[#F2A33C]" />
              </div>
              <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-black/80 text-white border border-white/20">
                {selectedMapLoc.name}
              </span>
            </div>
          </div>

          <div className="p-4 space-y-3">
            <div className="grid grid-cols-2 gap-2 text-xs">
              {locations.slice(0, 4).map((loc) => (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setSelectedMapLoc(loc)}
                  className={`p-2.5 rounded-xl border text-left font-bold transition ${
                    selectedMapLoc.id === loc.id
                      ? 'border-[#36513D] bg-[#EBF2EC] text-[#36513D]'
                      : 'border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <p className="truncate">{loc.village || loc.district}</p>
                  <span className="text-[10px] text-slate-500 font-normal">PIN {loc.pincode}</span>
                </button>
              ))}
            </div>

            <Button
              fullWidth
              size="lg"
              variant="primary"
              icon={<Check className="w-5 h-5" />}
              onClick={() => onSelectLocation(selectedMapLoc)}
            >
              Set Map Pin Location
            </Button>
          </div>
        </Card>
      )}

    </div>
  );
};
