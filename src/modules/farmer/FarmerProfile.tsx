import React, { useState } from 'react';
import { useApp } from '../../state/AppContext';
import { SUPPORTED_LANGUAGES } from '../../translations';
import { LanguageCode } from '../../models/types';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { User, Phone, MapPin, Globe, History, HelpCircle, LogOut, Check, ChevronRight } from 'lucide-react';

export const FarmerProfile: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const {
    currentFarmer,
    userPhone,
    selectedLocation,
    setSelectedLocation,
    language,
    setLanguage,
    locations,
    logout,
    t
  } = useApp();

  const [showLanguageModal, setShowLanguageModal] = useState<boolean>(false);
  const [showLocationModal, setShowLocationModal] = useState<boolean>(false);

  const currentLangObj = SUPPORTED_LANGUAGES.find((l) => l.code === language) || SUPPORTED_LANGUAGES[0];

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto space-y-5 pb-24 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-extrabold text-[#273C2D]">{t('profile.title')}</h1>
      </div>

      {/* User Info Card */}
      <Card padding="lg" className="space-y-3 border-slate-200 shadow-soft bg-white">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#36513D] text-[#F2A33C] flex items-center justify-center font-bold text-xl shadow">
            <User className="w-9 h-9" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">{currentFarmer.name}</h2>
            <p className="text-xs text-slate-500 flex items-center gap-1 font-semibold">
              <Phone className="w-3.5 h-3.5 text-slate-400" />
              {userPhone}
            </p>
          </div>
        </div>
      </Card>

      {/* Settings Options */}
      <div className="space-y-3">
        
        {/* Farm Location Option */}
        <Card
          variant="interactive"
          padding="md"
          onClick={() => setShowLocationModal(true)}
          className="flex items-center justify-between border-slate-200 bg-white"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#F2A33C] flex items-center justify-center font-bold">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                {t('profile.farmLocation')}
              </span>
              <span className="text-sm font-extrabold text-slate-900">{selectedLocation.name}</span>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-400" />
        </Card>

        {/* Language Option */}
        <Card
          variant="interactive"
          padding="md"
          onClick={() => setShowLanguageModal(true)}
          className="flex items-center justify-between border-slate-200 bg-white"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EBF2EC] text-[#36513D] flex items-center justify-center font-bold">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                {t('profile.language')}
              </span>
              <span className="text-sm font-extrabold text-slate-900">
                {currentLangObj.name} ({currentLangObj.englishName})
              </span>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-400" />
        </Card>

        {/* History */}
        <Card
          variant="interactive"
          padding="md"
          onClick={() => onNavigate('/farmer/past-bookings')}
          className="flex items-center justify-between border-slate-200 bg-white"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center font-bold">
              <History className="w-5 h-5" />
            </div>
            <span className="text-sm font-bold text-slate-800">{t('profile.myBookings')}</span>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-400" />
        </Card>

        {/* Help */}
        <Card
          variant="interactive"
          padding="md"
          onClick={() => onNavigate('/farmer/tracking')}
          className="flex items-center justify-between border-slate-200 bg-white"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
              <HelpCircle className="w-5 h-5" />
            </div>
            <span className="text-sm font-bold text-slate-800">{t('profile.help')}</span>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-400" />
        </Card>

      </div>

      {/* Logout */}
      <Button
        fullWidth
        size="lg"
        variant="danger"
        icon={<LogOut className="w-5 h-5" />}
        onClick={logout}
      >
        {t('profile.logout')}
      </Button>

      {/* Language Switcher Modal */}
      {showLanguageModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl space-y-4 border border-slate-100">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-lg text-slate-900">{t('profile.chooseLanguage')}</h3>
              <button onClick={() => setShowLanguageModal(false)} className="text-slate-400 p-1">✕</button>
            </div>

            <div className="grid grid-cols-2 gap-2 max-h-72 overflow-y-auto">
              {SUPPORTED_LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => {
                    setLanguage(lang.code as LanguageCode);
                    setShowLanguageModal(false);
                  }}
                  className={`p-3 rounded-xl border text-left transition flex items-center justify-between ${
                    language === lang.code
                      ? 'border-[#36513D] bg-[#EBF2EC] font-bold text-[#36513D]'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div className="text-sm font-bold">{lang.name}</div>
                    <div className="text-[11px] text-slate-500 font-normal">{lang.englishName}</div>
                  </div>
                  {language === lang.code && <Check className="w-4 h-4 text-[#36513D]" />}
                </button>
              ))}
            </div>

            <Button variant="secondary" fullWidth onClick={() => setShowLanguageModal(false)}>
              Close
            </Button>
          </div>
        </div>
      )}

      {/* Farm Location Change Modal */}
      {showLocationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl space-y-4 border border-slate-100">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-lg text-slate-900">{t('profile.changeLocation')}</h3>
              <button onClick={() => setShowLocationModal(false)} className="text-slate-400 p-1">✕</button>
            </div>

            <div className="space-y-2 max-h-72 overflow-y-auto">
              {locations.map((loc) => (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => {
                    setSelectedLocation(loc);
                    setShowLocationModal(false);
                  }}
                  className={`w-full text-left p-3 rounded-xl border transition flex items-center justify-between ${
                    selectedLocation.id === loc.id
                      ? 'border-[#36513D] bg-[#EBF2EC] font-bold text-[#36513D]'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <p className="text-xs font-bold">{loc.name}</p>
                    <p className="text-[11px] text-slate-500">District: {loc.district} • PIN: {loc.pincode}</p>
                  </div>
                  {selectedLocation.id === loc.id && <Check className="w-4 h-4 text-[#36513D]" />}
                </button>
              ))}
            </div>

            <Button variant="secondary" fullWidth onClick={() => setShowLocationModal(false)}>
              Close
            </Button>
          </div>
        </div>
      )}

    </div>
  );
};
