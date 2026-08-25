import React from 'react';
import { useApp } from '../../state/AppContext';
import { Location } from '../../models/types';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { MapPin, CheckCircle2, RotateCcw } from 'lucide-react';

interface LocationConfirmProps {
  location: Location;
  onConfirm: () => void;
  onChangeLocation: () => void;
}

export const LocationConfirm: React.FC<LocationConfirmProps> = ({
  location,
  onConfirm,
  onChangeLocation
}) => {
  const { t } = useApp();

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto space-y-6 text-center animate-in fade-in duration-300">
      
      {/* Icon */}
      <div className="w-20 h-20 rounded-full bg-emerald-100 text-[#36513D] flex items-center justify-center mx-auto shadow-lg">
        <MapPin className="w-11 h-11 text-[#F2A33C]" />
      </div>

      <div className="space-y-1">
        <h1 className="text-2xl font-extrabold text-[#273C2D]">{t('location.confirmTitle')}</h1>
        <p className="text-xs text-slate-600">Please verify your primary farm location in Odisha</p>
      </div>

      {/* Location Details Box */}
      <Card padding="lg" className="space-y-3 text-left border-2 border-[#36513D]/20 shadow-soft bg-white">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
          <div className="w-10 h-10 rounded-xl bg-[#EBF2EC] text-[#36513D] flex items-center justify-center font-bold">
            📍
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">{location.village || location.name.split(',')[0]}</h2>
            <p className="text-xs text-slate-500">{location.district}, {location.state}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
            <span className="text-slate-500 block">{t('location.district')}</span>
            <span className="font-extrabold text-slate-900">{location.district}</span>
          </div>
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
            <span className="text-slate-500 block">{t('location.pin')}</span>
            <span className="font-extrabold text-slate-900">{location.pincode}</span>
          </div>
        </div>
      </Card>

      {/* Action CTAs */}
      <div className="space-y-3 pt-2">
        <Button
          fullWidth
          size="lg"
          variant="primary"
          icon={<CheckCircle2 className="w-5 h-5" />}
          onClick={onConfirm}
        >
          {t('location.confirmBtn')}
        </Button>

        <Button
          fullWidth
          size="md"
          variant="outline"
          icon={<RotateCcw className="w-4 h-4" />}
          onClick={onChangeLocation}
        >
          {t('location.changeBtn')}
        </Button>
      </div>

    </div>
  );
};
