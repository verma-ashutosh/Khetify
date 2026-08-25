import React, { useState } from 'react';
import { useApp } from '../state/AppContext';
import { SUPPORTED_LANGUAGES } from '../translations';
import { LanguageCode } from '../models/types';
import { LogoWordmark } from './brand/LogoWordmark';
import { MapPin, Smartphone, Monitor, ChevronDown, RotateCcw, ShieldAlert, User, Tractor, Globe } from 'lucide-react';
import { Button } from './Button';

export const Navbar: React.FC = () => {
  const {
    role,
    setRole,
    language,
    setLanguage,
    selectedLocation,
    setSelectedLocation,
    locations,
    isMobileSimulator,
    setIsMobileSimulator,
    resetDemoData,
    t
  } = useApp();

  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);

  const currentLangObj = SUPPORTED_LANGUAGES.find((l) => l.code === language) || SUPPORTED_LANGUAGES[0];

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#36513D] text-white shadow-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-2">
            
            {/* Custom Brand Logo & Wordmark */}
            <div
              className="cursor-pointer shrink-0"
              onClick={() => setRole('farmer')}
              title="Go to Farmer Home"
            >
              <LogoWordmark markSize={36} textSize="md" variant="light" />
            </div>

            {/* Location Badge Indicator */}
            <button
              onClick={() => setIsLocationModalOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 transition text-xs border border-white/15 text-emerald-50 max-w-[140px] sm:max-w-xs truncate"
              title="Change farm location"
            >
              <MapPin className="w-3.5 h-3.5 text-[#F2A33C] shrink-0" />
              <span className="truncate font-bold">{selectedLocation.village || selectedLocation.name.split(',')[0]}</span>
              <ChevronDown className="w-3 h-3 opacity-70 shrink-0" />
            </button>

            {/* Right Controls: Role Switcher + Language Selector + Mobile Frame Toggle */}
            <div className="flex items-center gap-1.5 shrink-0">
              
              {/* Language Selector Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                  className="flex items-center gap-1 px-2 py-1 rounded-lg bg-black/20 hover:bg-black/30 border border-white/15 text-xs text-white font-bold"
                  title="Switch Language"
                >
                  <Globe className="w-3.5 h-3.5 text-[#F2A33C]" />
                  <span className="hidden xs:inline">{currentLangObj.name}</span>
                  <ChevronDown className="w-3 h-3" />
                </button>

                {isLangDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-44 bg-white text-slate-900 rounded-xl shadow-2xl border border-slate-200 py-1.5 z-50 animate-in fade-in">
                    <div className="px-3 py-1 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                      Select Language
                    </div>
                    {SUPPORTED_LANGUAGES.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code as LanguageCode);
                          setIsLangDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 text-xs transition flex items-center justify-between ${
                          language === lang.code ? 'bg-[#EBF2EC] font-bold text-[#36513D]' : 'hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <span className="font-bold">{lang.name}</span>
                        <span className="text-[10px] text-slate-400 font-normal">{lang.englishName}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Role Quick Switcher */}
              <div className="bg-black/20 p-1 rounded-xl flex items-center gap-0.5 border border-white/10">
                <button
                  onClick={() => setRole('farmer')}
                  className={`px-2 py-1 rounded-lg text-xs font-semibold transition flex items-center gap-1 ${
                    role === 'farmer' ? 'bg-[#F2A33C] text-[#273C2D] shadow' : 'text-emerald-100 hover:text-white'
                  }`}
                  title="Farmer Mode"
                >
                  <User className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => setRole('provider')}
                  className={`px-2 py-1 rounded-lg text-xs font-semibold transition flex items-center gap-1 ${
                    role === 'provider' ? 'bg-[#F2A33C] text-[#273C2D] shadow' : 'text-emerald-100 hover:text-white'
                  }`}
                  title="Provider Mode"
                >
                  <Tractor className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => setRole('admin')}
                  className={`px-2 py-1 rounded-lg text-xs font-semibold transition flex items-center gap-1 ${
                    role === 'admin' ? 'bg-rose-500 text-white shadow' : 'text-emerald-100 hover:text-white'
                  }`}
                  title="Admin Portal"
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Mobile Simulator Toggle */}
              <button
                onClick={() => setIsMobileSimulator(!isMobileSimulator)}
                className="hidden md:flex items-center justify-center p-1.5 rounded-xl bg-white/10 hover:bg-white/20 transition text-emerald-100 hover:text-white border border-white/15"
                title={isMobileSimulator ? 'Full Screen Desktop' : 'Mobile PWA Frame View'}
              >
                {isMobileSimulator ? <Monitor className="w-4 h-4 text-[#F2A33C]" /> : <Smartphone className="w-4 h-4" />}
              </button>

            </div>

          </div>
        </div>
      </header>

      {/* Location Picker Modal */}
      {isLocationModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-[#36513D] flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#F2A33C]" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-800">{t('profile.changeLocation')}</h3>
                  <p className="text-xs text-slate-500">Select your farm location in India</p>
                </div>
              </div>
              <button onClick={() => setIsLocationModalOpen(false)} className="text-slate-400 p-1 rounded-lg">
                ✕
              </button>
            </div>

            <div className="space-y-2 mb-5 max-h-64 overflow-y-auto">
              {locations.map((loc) => (
                <button
                  key={loc.id}
                  onClick={() => {
                    setSelectedLocation(loc);
                    setIsLocationModalOpen(false);
                  }}
                  className={`w-full text-left p-3 rounded-xl border transition flex items-center justify-between ${
                    selectedLocation.id === loc.id
                      ? 'border-[#36513D] bg-[#EBF2EC] font-semibold text-[#36513D]'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  <div>
                    <p className="text-sm font-bold">{loc.name}</p>
                    <p className="text-xs text-slate-500">District: {loc.district} • PIN: {loc.pincode}</p>
                  </div>
                  {selectedLocation.id === loc.id && (
                    <span className="w-2.5 h-2.5 rounded-full bg-[#36513D]" />
                  )}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <Button
                variant="secondary"
                fullWidth
                onClick={() => {
                  setSelectedLocation(locations[0]);
                  setIsLocationModalOpen(false);
                }}
              >
                {t('location.useCurrent')}
              </Button>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => {
                  resetDemoData();
                  setIsLocationModalOpen(false);
                }}
                className="text-xs text-slate-500 hover:text-rose-600 flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Demo Session
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
