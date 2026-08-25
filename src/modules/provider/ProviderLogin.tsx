import React from 'react';
import { useApp } from '../../state/AppContext';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Tractor, ShieldCheck, Star } from 'lucide-react';

export const ProviderLogin: React.FC<{ onLoginSuccess: () => void }> = ({ onLoginSuccess }) => {
  const { providers, setCurrentProvider, currentProvider } = useApp();

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto space-y-6">
      
      <div className="text-center space-y-2 pt-2">
        <div className="w-16 h-16 rounded-2xl bg-[#36513D] text-[#F2A33C] flex items-center justify-center mx-auto shadow-lg">
          <Tractor className="w-9 h-9 stroke-[2.5]" />
        </div>
        <h1 className="text-2xl font-extrabold text-[#273C2D]">Provider Demo Login</h1>
        <p className="text-xs text-slate-600">Select a demo provider account to view & accept job requests</p>
      </div>

      <div className="space-y-3">
        {providers.map((p) => {
          const isSelected = currentProvider.id === p.id;
          return (
            <Card
              key={p.id}
              variant="interactive"
              padding="md"
              onClick={() => {
                setCurrentProvider(p);
                onLoginSuccess();
              }}
              className={`flex items-center justify-between border-2 ${
                isSelected ? 'border-[#36513D] bg-[#EBF2EC]' : 'border-slate-200 bg-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <img
                  src={p.avatar || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150'}
                  alt={p.name}
                  className="w-12 h-12 rounded-xl object-cover"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-extrabold text-sm text-slate-900">{p.name}</h3>
                    {p.verificationLevel === 'trusted' && (
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    )}
                  </div>
                  <p className="text-xs text-slate-500">{p.phone} • ₹{p.ratePerAcre}/acre</p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-bold text-amber-600 flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  4.8
                </span>
                <span className="text-[10px] text-slate-500 block">{p.verificationLevel}</span>
              </div>
            </Card>
          );
        })}
      </div>

      <Button
        fullWidth
        size="lg"
        variant="primary"
        onClick={onLoginSuccess}
      >
        Continue as {currentProvider.name}
      </Button>

    </div>
  );
};
