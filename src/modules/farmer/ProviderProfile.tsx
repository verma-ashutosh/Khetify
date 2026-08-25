import React from 'react';
import { useApp } from '../../state/AppContext';
import { Provider } from '../../models/types';
import { calculateBookingPrice } from '../../services/pricingService';
import { INITIAL_REVIEWS } from '../../state/mockData';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Star, ShieldCheck, Phone, Globe, Tractor, ArrowRight, CheckCircle2, Quote, MapPin } from 'lucide-react';

interface ProviderProfileProps {
  provider: Provider;
  onBookThisProvider: () => void;
  onBack: () => void;
}

export const ProviderProfile: React.FC<ProviderProfileProps> = ({ provider, onBookThisProvider, onBack }) => {
  const { metrics, machines, draftJob, selectedLocation, t } = useApp();

  const m = metrics.find((met) => met.providerId === provider.id) || {
    jobsCompleted: 42,
    onTimePercentage: 96,
    cancellationRate: 1,
    averageRating: 4.8,
    repeatCustomerPercentage: 65
  };

  const providerMachines = machines.filter((mac) => provider.machines.includes(mac.id));
  const reviews = INITIAL_REVIEWS[provider.id] || INITIAL_REVIEWS['provider-1'];
  const pricing = calculateBookingPrice(draftJob.areaAcres, provider.ratePerAcre);

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto space-y-5 animate-in fade-in duration-300">
      
      {/* Top Header & Back */}
      <button
        onClick={onBack}
        className="text-xs font-semibold text-[#36513D] hover:underline flex items-center gap-1"
      >
        ← {t('location.changeBtn')}
      </button>

      {/* Hero Profile Card */}
      <Card padding="lg" className="space-y-4 border-slate-200 shadow-soft bg-white">
        <div className="flex items-start gap-4">
          <img
            src={provider.avatar || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150'}
            alt={provider.name}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-[#36513D]/20 shadow-sm"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-extrabold text-slate-900">{provider.name}</h2>
              {provider.verificationLevel === 'trusted' && (
                <span className="flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900 border border-emerald-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                  {t('providers.trusted')}
                </span>
              )}
            </div>

            <p className="text-xs font-bold text-[#36513D] flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#F2A33C]" />
              {provider.locationName || selectedLocation.name} ({t('providers.kmAway', { km: provider.distanceKm })})
            </p>

            <p className="text-xs text-slate-600 flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-slate-400" />
              {provider.phone}
            </p>

            <p className="text-xs text-slate-600 flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-slate-400" />
              Languages: <strong className="text-slate-800">{provider.languages.join(', ')}</strong>
            </p>
          </div>
        </div>

        {/* Reliability Score Grid */}
        <div className="grid grid-cols-4 gap-2 pt-2 border-t border-slate-100 text-center">
          <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
            <span className="text-xs text-slate-500 block">Rating</span>
            <span className="text-sm font-extrabold text-amber-600 flex items-center justify-center gap-0.5">
              <Star className="w-3.5 h-3.5 fill-amber-500" />
              {m.averageRating}
            </span>
          </div>

          <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
            <span className="text-xs text-slate-500 block">Jobs</span>
            <span className="text-sm font-extrabold text-[#36513D]">{m.jobsCompleted}</span>
          </div>

          <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
            <span className="text-xs text-slate-500 block">On-Time</span>
            <span className="text-sm font-extrabold text-emerald-700">{m.onTimePercentage}%</span>
          </div>

          <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
            <span className="text-xs text-slate-500 block">Repeat</span>
            <span className="text-sm font-extrabold text-[#F2A33C]">{m.repeatCustomerPercentage}%</span>
          </div>
        </div>
      </Card>

      {/* Equipment List */}
      <Card padding="md" className="space-y-3 border-slate-200 bg-white">
        <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
          <Tractor className="w-4 h-4 text-[#36513D]" />
          Verified Machinery & Implements
        </h3>

        <div className="space-y-2">
          {providerMachines.map((mac) => (
            <div key={mac.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div>
                <p className="text-xs font-extrabold text-slate-800">{mac.name}</p>
                <p className="text-[11px] text-slate-500">Type: {mac.type} • Engine: {mac.hp} HP</p>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                Verified
              </span>
            </div>
          ))}
        </div>
      </Card>

      {/* Price Estimate Breakdown */}
      <Card padding="md" className="space-y-3 border-[#36513D]/20 bg-[#EBF2EC]/40">
        <h3 className="font-bold text-sm text-[#273C2D]">Price Breakdown for {draftJob.areaAcres} Acres</h3>

        <div className="space-y-2 text-xs">
          <div className="flex justify-between text-slate-700">
            <span>Base Tillage Rate ({draftJob.areaAcres} acres × ₹{pricing.baseRatePerAcre})</span>
            <span className="font-semibold">₹{pricing.baseAmount.toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between text-slate-700">
            <span>Operator & Fuel Allowance</span>
            <span className="font-semibold">₹{pricing.operatorCharge}</span>
          </div>
          <div className="flex justify-between text-slate-700">
            <span>Transport & Mobilization Fee</span>
            <span className="font-semibold">₹{pricing.transportFee}</span>
          </div>
          <div className="flex justify-between text-slate-700">
            <span>Khetify Platform Fee</span>
            <span className="font-bold text-emerald-700">FREE Pilot</span>
          </div>
          <div className="pt-2 border-t border-[#36513D]/20 flex justify-between text-sm font-extrabold text-[#36513D]">
            <span>{t('providers.estTotal')}</span>
            <span className="text-base">₹{pricing.estimatedTotal.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </Card>

      {/* Verified Reviews */}
      <div className="space-y-2">
        <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
          <Quote className="w-4 h-4 text-[#F2A33C]" />
          Farmer Reviews
        </h3>

        <div className="space-y-2">
          {reviews.map((rev) => (
            <Card key={rev.id} padding="sm" className="space-y-1 bg-white border-slate-100">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800">{rev.farmerName} ({rev.locationName})</span>
                <span className="flex items-center gap-0.5 text-amber-600 font-bold">
                  <Star className="w-3 h-3 fill-amber-500" />
                  {rev.rating}
                </span>
              </div>
              <p className="text-xs text-slate-600 italic">"{rev.comment}"</p>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA Button */}
      <Button
        fullWidth
        size="lg"
        variant="accent"
        icon={<ArrowRight className="w-5 h-5" />}
        onClick={onBookThisProvider}
      >
        {t('providers.bookNow')} ({provider.name})
      </Button>

    </div>
  );
};
