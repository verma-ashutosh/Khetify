import React, { useState } from 'react';
import { useApp } from '../../state/AppContext';
import { Provider } from '../../models/types';
import { calculateBookingPrice } from '../../services/pricingService';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Star, ShieldCheck, MapPin, Clock, ArrowRight, SlidersHorizontal } from 'lucide-react';

interface ProviderListProps {
  onSelectProvider: (p: Provider) => void;
  onBookNow: (p: Provider) => void;
}

export const ProviderList: React.FC<ProviderListProps> = ({ onSelectProvider, onBookNow }) => {
  const { providers, metrics, draftJob, selectedLocation, t } = useApp();
  const [sortBy, setSortBy] = useState<'distance' | 'price' | 'rating'>('distance');

  // Available providers with pricing and dynamic distance
  const availableProviders = providers.map((p) => {
    const met = metrics.find((m) => m.providerId === p.id) || {
      averageRating: 4.8,
      onTimePercentage: 96,
      jobsCompleted: 35
    };
    const pricing = calculateBookingPrice(draftJob.areaAcres, p.ratePerAcre);

    return {
      provider: p,
      metrics: met,
      pricing
    };
  });

  // Sort providers (Nearest first by default)
  availableProviders.sort((a, b) => {
    if (sortBy === 'distance') return a.provider.distanceKm - b.provider.distanceKm;
    if (sortBy === 'price') return a.pricing.estimatedTotal - b.pricing.estimatedTotal;
    return b.metrics.averageRating - a.metrics.averageRating;
  });

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto space-y-5 animate-in fade-in duration-300">
      
      {/* Header Summary */}
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-[#273C2D]">{t('providers.title')}</h2>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#EBF2EC] text-[#36513D]">
            {t('providers.nearCount', { count: availableProviders.length, location: selectedLocation.village || selectedLocation.district })}
          </span>
        </div>
        <p className="text-xs text-slate-600">
          {t('providers.showingFor', { acres: draftJob.areaAcres, job: draftJob.jobType.toLowerCase() })}
        </p>
      </div>

      {/* Filter / Sort bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        <span className="text-slate-500 font-semibold flex items-center gap-1 shrink-0">
          <SlidersHorizontal className="w-3.5 h-3.5" />
          {t('providers.sortBy')}
        </span>

        {[
          { key: 'distance', label: t('providers.nearest') },
          { key: 'rating', label: t('providers.highestRated') },
          { key: 'price', label: t('providers.lowestPrice') }
        ].map((opt) => (
          <button
            key={opt.key}
            onClick={() => setSortBy(opt.key as any)}
            className={`px-3 py-1.5 rounded-full font-semibold border transition shrink-0 ${
              sortBy === opt.key
                ? 'bg-[#36513D] text-white border-[#36513D]'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Provider Cards */}
      <div className="space-y-4">
        {availableProviders.map(({ provider, metrics: m, pricing }) => (
          <Card
            key={provider.id}
            variant="default"
            padding="md"
            className="space-y-3.5 border-slate-200 hover:border-[#36513D]/40 transition shadow-soft bg-white"
          >
            {/* Top row: Avatar, Name, Badges */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src={provider.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'}
                  alt={provider.name}
                  className="w-13 h-13 rounded-xl object-cover border-2 border-slate-100 shadow-xs"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-extrabold text-base text-slate-900">{provider.name}</h3>
                    {provider.verificationLevel === 'trusted' && (
                      <span className="flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-900 border border-emerald-300">
                        <ShieldCheck className="w-3 h-3 text-emerald-700" />
                        {t('providers.trusted')}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2.5 text-xs text-slate-600 mt-0.5">
                    <span className="flex items-center gap-1 font-bold text-amber-600">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      {m.averageRating}
                    </span>
                    <span>•</span>
                    <span className="text-slate-600">{m.jobsCompleted} jobs</span>
                    <span>•</span>
                    <span className="text-emerald-700 font-semibold">{m.onTimePercentage}% on-time</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Middle info grid: Machine, Distance, Estimated Arrival */}
            <div className="grid grid-cols-2 gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-xs">
              <div className="flex items-center gap-1.5 font-extrabold text-[#36513D]">
                <MapPin className="w-3.5 h-3.5 text-[#F2A33C] shrink-0" />
                <span>{t('providers.kmAway', { km: provider.distanceKm })}</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-700">
                <Clock className="w-3.5 h-3.5 text-[#36513D] shrink-0" />
                <span className="truncate">{provider.estimatedArrival}</span>
              </div>
            </div>

            {/* Price & CTA Row */}
            <div className="flex items-center justify-between pt-1 border-t border-slate-100">
              <div>
                <div className="flex items-baseline gap-1 text-slate-900">
                  <span className="text-xs font-medium text-slate-500">{t('providers.estTotal')}</span>
                  <span className="text-lg font-extrabold text-[#36513D]">₹{pricing.estimatedTotal.toLocaleString('en-IN')}</span>
                </div>
                <p className="text-[11px] text-slate-500">
                  {t('providers.perAcre', { rate: provider.ratePerAcre })}
                </p>
              </div>

              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onSelectProvider(provider)}
                >
                  {t('providers.details')}
                </Button>
                <Button
                  size="sm"
                  variant="accent"
                  icon={<ArrowRight className="w-4 h-4" />}
                  onClick={() => {
                    onSelectProvider(provider);
                    onBookNow(provider);
                  }}
                >
                  {t('providers.bookNow')}
                </Button>
              </div>
            </div>

          </Card>
        ))}
      </div>

    </div>
  );
};
