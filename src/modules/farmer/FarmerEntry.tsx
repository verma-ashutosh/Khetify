import React from 'react';
import { useApp } from '../../state/AppContext';
import { MapPin, Sprout, ArrowRight, ShieldCheck, Award } from 'lucide-react';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';

export const FarmerEntry: React.FC<{ onNext: () => void }> = ({ onNext }) => {
  const { selectedLocation, setSelectedLocation, locations, currentFarmer } = useApp();

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto space-y-6">
      
      {/* Hero Welcome Banner */}
      <div className="text-center space-y-3 pt-2">
        <div className="w-16 h-16 rounded-2xl bg-[#36513D] text-[#F2A33C] flex items-center justify-center mx-auto shadow-lg">
          <Sprout className="w-10 h-10 stroke-[2.5]" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#273C2D]">
          Welcome, {currentFarmer.name}!
        </h1>
        <p className="text-slate-600 text-sm max-w-xs mx-auto">
          Get tractors, harvesters, and sprayers delivered directly to your field on time.
        </p>
      </div>

      {/* Location Picker Section */}
      <Card variant="glass" padding="lg" className="space-y-4 border-[#36513D]/20">
        <div className="flex items-center gap-2 text-[#36513D] font-bold text-base">
          <MapPin className="w-5 h-5 text-[#F2A33C]" />
          <span>Where is your farm located?</span>
        </div>

        <p className="text-xs text-slate-500">
          Selecting your location ensures we show available machines nearby in Odisha.
        </p>

        <div className="space-y-2">
          {locations.map((loc) => (
            <button
              key={loc.id}
              onClick={() => setSelectedLocation(loc)}
              className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between touch-target ${
                selectedLocation.id === loc.id
                  ? 'border-[#36513D] bg-[#EBF2EC] font-bold text-[#36513D] shadow-sm'
                  : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
              }`}
            >
              <div>
                <p className="text-sm font-semibold">{loc.name}</p>
                <p className="text-xs text-slate-500">District: {loc.district}</p>
              </div>
              {selectedLocation.id === loc.id && (
                <span className="w-3 h-3 rounded-full bg-[#36513D]" />
              )}
            </button>
          ))}
        </div>

        <Button
          fullWidth
          size="lg"
          variant="primary"
          icon={<ArrowRight className="w-5 h-5" />}
          onClick={onNext}
          className="mt-4"
        >
          Continue to Job Selection
        </Button>
      </Card>

      {/* Trust Badges */}
      <div className="grid grid-cols-2 gap-3 pt-2">
        <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/70 border border-slate-200">
          <ShieldCheck className="w-5 h-5 text-[#36513D] shrink-0" />
          <span className="text-xs text-slate-700 font-medium">Verified Equipment & Drivers</span>
        </div>
        <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/70 border border-slate-200">
          <Award className="w-5 h-5 text-[#F2A33C] shrink-0" />
          <span className="text-xs text-slate-700 font-medium">Pay After Work Completed</span>
        </div>
      </div>

    </div>
  );
};
