import React from 'react';
import { useApp } from '../../state/AppContext';
import { Card } from '../../components/Card';
import { Tractor, Sprout, Wind, Wheat, Wrench, MapPin, ChevronRight } from 'lucide-react';

interface JobTile {
  type: 'PLOUGHING' | 'SOWING' | 'SPRAYING' | 'HARVESTING' | 'OTHER';
  titleKey: string;
  descKey: string;
  icon: React.ReactNode;
  popular?: boolean;
}

export const FarmerHome: React.FC<{ onSelectJob: (type: 'PLOUGHING' | 'SOWING' | 'SPRAYING' | 'HARVESTING' | 'OTHER') => void }> = ({ onSelectJob }) => {
  const { selectedLocation, setDraftJob, t } = useApp();

  const tiles: JobTile[] = [
    {
      type: 'PLOUGHING',
      titleKey: 'home.ploughingTitle',
      descKey: 'home.ploughingDesc',
      icon: <Tractor className="w-8 h-8 text-[#36513D]" />,
      popular: true
    },
    {
      type: 'SOWING',
      titleKey: 'home.sowingTitle',
      descKey: 'home.sowingDesc',
      icon: <Sprout className="w-8 h-8 text-emerald-600" />
    },
    {
      type: 'SPRAYING',
      titleKey: 'home.sprayingTitle',
      descKey: 'home.sprayingDesc',
      icon: <Wind className="w-8 h-8 text-indigo-600" />
    },
    {
      type: 'HARVESTING',
      titleKey: 'home.harvestingTitle',
      descKey: 'home.harvestingDesc',
      icon: <Wheat className="w-8 h-8 text-[#F2A33C]" />,
      popular: true
    },
    {
      type: 'OTHER',
      titleKey: 'home.otherTitle',
      descKey: 'home.otherDesc',
      icon: <Wrench className="w-8 h-8 text-slate-600" />
    }
  ];

  const handleTileClick = (type: JobTile['type']) => {
    setDraftJob((prev) => ({ ...prev, jobType: type }));
    onSelectJob(type);
  };

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto space-y-5 animate-in fade-in duration-300">
      
      {/* Location Badge */}
      <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-[#F2A33C]" />
          <span className="text-xs font-semibold text-slate-700">{t('profile.farmLocation')}:</span>
          <span className="text-xs font-bold text-[#36513D]">{selectedLocation.name}</span>
        </div>
      </div>

      <div className="space-y-1">
        <h2 className="text-xl font-extrabold text-[#273C2D]">{t('home.title')}</h2>
        <p className="text-xs text-slate-600">{t('home.subtitle')}</p>
      </div>

      {/* Grid of Job Tiles */}
      <div className="space-y-3">
        {tiles.map((tile) => (
          <Card
            key={tile.type}
            variant="interactive"
            padding="md"
            onClick={() => handleTileClick(tile.type)}
            className="flex items-center justify-between gap-4 border-l-4 border-l-[#36513D] hover:border-l-[#F2A33C] transition-all"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-2xl bg-[#EBF2EC] flex items-center justify-center shrink-0 shadow-xs">
                {tile.icon}
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-base text-slate-900">{t(tile.titleKey)}</h3>
                  {tile.popular && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F2A33C]/20 text-[#273C2D] border border-[#F2A33C]/40">
                      {t('home.popular')}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600 leading-snug">{t(tile.descKey)}</p>
              </div>
            </div>

            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0 text-slate-400 group-hover:bg-[#36513D] group-hover:text-white transition">
              <ChevronRight className="w-5 h-5" />
            </div>
          </Card>
        ))}
      </div>

    </div>
  );
};
