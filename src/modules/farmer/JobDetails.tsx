import React, { useState } from 'react';
import { useApp } from '../../state/AppContext';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Calendar, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';

export const JobDetails: React.FC<{ onFindServices: () => void }> = ({ onFindServices }) => {
  const { draftJob, setDraftJob, t } = useApp();

  const [areaInput, setAreaInput] = useState<string>(String(draftJob.areaAcres || 2));
  const [selectedCrop, setSelectedCrop] = useState<string>(draftJob.cropType || 'Paddy');
  const [selectedDate, setSelectedDate] = useState<string>(draftJob.date || new Date().toISOString().split('T')[0]);
  const [selectedSlot, setSelectedSlot] = useState<'MORNING' | 'AFTERNOON' | 'EVENING'>(draftJob.timeSlot || 'MORNING');

  const acresNum = parseFloat(areaInput);
  const isValid = !isNaN(acresNum) && acresNum > 0 && acresNum <= 50;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;

    setDraftJob({
      jobType: draftJob.jobType,
      cropType: selectedCrop,
      areaAcres: acresNum,
      date: selectedDate,
      timeSlot: selectedSlot
    });

    onFindServices();
  };

  const crops = ['Paddy', 'Sugarcane', 'Wheat', 'Groundnut', 'Vegetables', 'Pulses'];

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto space-y-5 animate-in fade-in duration-300">
      
      <div className="space-y-1">
        <div className="inline-block px-2.5 py-0.5 rounded-md bg-[#36513D] text-white text-xs font-bold uppercase tracking-wider mb-1">
          {draftJob.jobType}
        </div>
        <h2 className="text-xl font-extrabold text-[#273C2D]">{t('details.title')}</h2>
        <p className="text-xs text-slate-600">{t('details.subtitle')}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Acreage Input */}
        <Card padding="md" className="space-y-2 border-slate-200">
          <label className="block text-sm font-bold text-slate-800">
            {t('details.acresLabel')} <span className="text-rose-500">*</span>
          </label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              step="0.5"
              min="0.5"
              max="50"
              value={areaInput}
              onChange={(e) => setAreaInput(e.target.value)}
              placeholder="e.g. 2"
              required
              className="w-full px-4 py-3 text-lg font-bold text-slate-900 bg-slate-50 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#36513D] focus:bg-white"
            />
            <span className="text-sm font-semibold text-slate-600 bg-slate-100 px-3 py-3 rounded-xl border border-slate-200">
              Acres
            </span>
          </div>
          
          {/* Quick preset buttons */}
          <div className="flex gap-2 pt-1">
            {[1, 2, 3, 5].map((acres) => (
              <button
                type="button"
                key={acres}
                onClick={() => setAreaInput(String(acres))}
                className={`px-3 py-1 text-xs rounded-lg font-semibold border transition ${
                  areaInput === String(acres)
                    ? 'bg-[#36513D] text-white border-[#36513D]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {acres} {acres === 1 ? 'acre' : 'acres'}
              </button>
            ))}
          </div>

          {!isValid && areaInput.length > 0 && (
            <p className="text-xs text-rose-600">Please enter a valid acreage between 0.5 and 50 acres.</p>
          )}
        </Card>

        {/* Crop Selection */}
        <Card padding="md" className="space-y-2 border-slate-200">
          <label className="block text-sm font-bold text-slate-800">{t('details.cropLabel')}</label>
          <div className="grid grid-cols-3 gap-2">
            {crops.map((crop) => (
              <button
                type="button"
                key={crop}
                onClick={() => setSelectedCrop(crop)}
                className={`p-2.5 rounded-xl border text-xs font-semibold transition touch-target ${
                  selectedCrop === crop
                    ? 'bg-[#EBF2EC] border-[#36513D] text-[#36513D] font-bold shadow-xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                {crop}
              </button>
            ))}
          </div>
        </Card>

        {/* Date Selection */}
        <Card padding="md" className="space-y-2 border-slate-200">
          <label className="block text-sm font-bold text-slate-800 flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-[#36513D]" />
            <span>{t('details.dateLabel')}</span>
          </label>

          <input
            type="date"
            value={selectedDate}
            min={new Date().toISOString().split('T')[0]}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full px-4 py-2.5 text-sm font-semibold text-slate-800 bg-slate-50 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#36513D]"
          />
        </Card>

        {/* Time Slot Selection */}
        <Card padding="md" className="space-y-2 border-slate-200">
          <label className="block text-sm font-bold text-slate-800 flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-[#F2A33C]" />
            <span>{t('details.slotLabel')}</span>
          </label>

          <div className="grid grid-cols-3 gap-2">
            {[
              { slot: 'MORNING', label: t('details.morning') },
              { slot: 'AFTERNOON', label: t('details.afternoon') },
              { slot: 'EVENING', label: t('details.evening') }
            ].map(({ slot, label }) => (
              <button
                type="button"
                key={slot}
                onClick={() => setSelectedSlot(slot as any)}
                className={`p-2.5 rounded-xl border text-left transition flex flex-col justify-between touch-target ${
                  selectedSlot === slot
                    ? 'bg-[#EBF2EC] border-[#36513D] text-[#36513D] font-bold shadow-xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-[11px] font-bold">{label.split('(')[0]}</span>
                  {selectedSlot === slot && <CheckCircle2 className="w-3.5 h-3.5 text-[#36513D]" />}
                </div>
                <span className="text-[9px] text-slate-500 mt-1">{label.split('(')[1]?.replace(')', '')}</span>
              </button>
            ))}
          </div>
        </Card>

        <Button
          type="submit"
          fullWidth
          size="lg"
          variant="accent"
          disabled={!isValid}
          icon={<ArrowRight className="w-5 h-5" />}
        >
          {t('details.findServices')}
        </Button>
      </form>

    </div>
  );
};
