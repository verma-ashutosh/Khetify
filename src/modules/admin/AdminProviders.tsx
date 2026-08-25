import React from 'react';
import { useApp } from '../../state/AppContext';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { ShieldCheck, Star, Check, X } from 'lucide-react';

export const AdminProviders: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { providers, metrics, verifyProvider } = useApp();

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto space-y-5 pb-24">
      
      <button onClick={onBack} className="text-xs font-semibold text-[#36513D] hover:underline">
        ← Back to Overview
      </button>

      <div className="space-y-1">
        <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          Provider Verification & Metrics Audit
        </h2>
        <p className="text-xs text-slate-500">Approve or upgrade provider verification levels in Odisha</p>
      </div>

      <div className="space-y-3">
        {providers.map((p) => {
          const m = metrics.find((met) => met.providerId === p.id) || {
            jobsCompleted: 20,
            onTimePercentage: 90,
            averageRating: 4.5
          };

          return (
            <Card key={p.id} padding="md" className="space-y-3 border-slate-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={p.avatar || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150'}
                    alt={p.name}
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                  <div>
                    <h3 className="font-extrabold text-sm text-slate-900">{p.name}</h3>
                    <p className="text-xs text-slate-500">{p.phone} • ₹{p.ratePerAcre}/acre</p>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                    p.verificationLevel === 'trusted'
                      ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                      : 'bg-amber-100 text-amber-900 border border-amber-300'
                  }`}
                >
                  {p.verificationLevel}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 bg-slate-50 p-2 rounded-xl text-center text-xs">
                <div>
                  <span className="text-slate-500 block">Rating</span>
                  <span className="font-bold text-amber-600 flex items-center justify-center gap-0.5">
                    <Star className="w-3 h-3 fill-amber-500" />
                    {m.averageRating}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">Completed</span>
                  <span className="font-bold text-slate-800">{m.jobsCompleted}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">On-Time</span>
                  <span className="font-bold text-emerald-700">{m.onTimePercentage}%</span>
                </div>
              </div>

              <div className="flex gap-2 pt-1">
                {p.verificationLevel !== 'trusted' ? (
                  <Button
                    size="sm"
                    variant="primary"
                    fullWidth
                    icon={<Check className="w-4 h-4" />}
                    onClick={() => verifyProvider(p.id, 'trusted')}
                  >
                    Approve as "Trusted Provider"
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    variant="outline"
                    fullWidth
                    icon={<X className="w-4 h-4" />}
                    onClick={() => verifyProvider(p.id, 'basic')}
                  >
                    Downgrade to Basic
                  </Button>
                )}
              </div>
            </Card>
          );
        })}
      </div>

    </div>
  );
};
