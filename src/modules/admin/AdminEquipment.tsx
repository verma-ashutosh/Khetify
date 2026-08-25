import React from 'react';
import { useApp } from '../../state/AppContext';
import { Card } from '../../components/Card';
import { Tractor, CheckCircle2 } from 'lucide-react';

export const AdminEquipment: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { machines, providers } = useApp();

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto space-y-5 pb-24">
      
      <button onClick={onBack} className="text-xs font-semibold text-[#36513D] hover:underline">
        ← Back to Overview
      </button>

      <div className="space-y-1">
        <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
          <Tractor className="w-5 h-5 text-[#F2A33C]" />
          Machinery & Equipment Audit
        </h2>
        <p className="text-xs text-slate-500">Registry of registered tractors, harvesters & sprayers in Odisha</p>
      </div>

      <div className="space-y-3">
        {machines.map((mac) => {
          const owner = providers.find((p) => p.id === mac.ownerId) || providers[0];

          return (
            <Card key={mac.id} padding="md" className="space-y-2 border-slate-200">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-sm text-slate-900">{mac.name}</h3>
                <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                  Available
                </span>
              </div>

              <div className="text-xs text-slate-600 space-y-1">
                <p>Category: <strong className="text-slate-800 uppercase">{mac.type}</strong> • Engine Power: <strong>{mac.hp} HP</strong></p>
                <p>Owner Provider: <strong>{owner.name} ({owner.phone})</strong></p>
              </div>
            </Card>
          );
        })}
      </div>

    </div>
  );
};
