import React, { useState } from 'react';
import { useApp } from '../../state/AppContext';
import { Provider } from '../../models/types';
import { calculateBookingPrice } from '../../services/pricingService';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { ShieldCheck, Calendar, Clock, MapPin, CheckCircle2, AlertCircle } from 'lucide-react';

interface BookingConfirmProps {
  provider: Provider;
  onConfirmSuccess: () => void;
  onBack: () => void;
}

export const BookingConfirm: React.FC<BookingConfirmProps> = ({ provider, onConfirmSuccess, onBack }) => {
  const { currentFarmer, selectedLocation, draftJob, createBooking } = useApp();
  const [loading, setLoading] = useState(false);

  const priceBreakdown = calculateBookingPrice(draftJob.areaAcres, provider.ratePerAcre);

  const handleConfirm = () => {
    setLoading(true);
    setTimeout(() => {
      createBooking(provider, priceBreakdown);
      setLoading(false);
      onConfirmSuccess();
    }, 600);
  };

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto space-y-5">
      
      <button
        onClick={onBack}
        className="text-xs font-semibold text-[#36513D] hover:underline"
      >
        ← Back
      </button>

      <div className="space-y-1">
        <h2 className="text-xl font-extrabold text-[#273C2D]">Confirm Your Booking</h2>
        <p className="text-xs text-slate-600">Review your job details and total cost before requesting</p>
      </div>

      {/* Farmer & Location Box */}
      <Card padding="md" className="space-y-3 border-slate-200">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <span className="text-xs text-slate-500">Farmer Name</span>
          <span className="text-sm font-bold text-slate-800">{currentFarmer.name} ({currentFarmer.phone})</span>
        </div>

        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <span className="text-xs text-slate-500">Farm Location</span>
          <span className="text-xs font-semibold text-[#36513D] flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-[#F2A33C]" />
            {selectedLocation.name}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-500">Job Type & Crop</span>
          <span className="text-xs font-bold text-slate-900">
            {draftJob.jobType} • {draftJob.cropType} ({draftJob.areaAcres} Acres)
          </span>
        </div>
      </Card>

      {/* Provider Details */}
      <Card padding="md" className="space-y-3 border-slate-200">
        <div className="flex items-center gap-3">
          <img
            src={provider.avatar || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150'}
            alt={provider.name}
            className="w-12 h-12 rounded-xl object-cover border border-slate-200"
          />
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-extrabold text-sm text-slate-900">{provider.name}</h3>
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-xs text-slate-500">Rate: ₹{provider.ratePerAcre} / acre</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-xs">
          <div className="flex items-center gap-1 text-slate-700">
            <Calendar className="w-3.5 h-3.5 text-[#36513D]" />
            <span>Date: {draftJob.date}</span>
          </div>
          <div className="flex items-center gap-1 text-slate-700">
            <Clock className="w-3.5 h-3.5 text-[#F2A33C]" />
            <span>Slot: {draftJob.timeSlot}</span>
          </div>
        </div>
      </Card>

      {/* Final Cost Breakdown */}
      <Card padding="md" className="space-y-3 bg-[#EBF2EC] border-[#36513D]/30">
        <h3 className="font-bold text-sm text-[#273C2D]">Cost Summary</h3>

        <div className="space-y-1.5 text-xs text-slate-700">
          <div className="flex justify-between">
            <span>Tillage Work ({draftJob.areaAcres} acres × ₹{priceBreakdown.baseRatePerAcre})</span>
            <span className="font-semibold">₹{priceBreakdown.baseAmount.toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between">
            <span>Operator & Fuel Allowance</span>
            <span className="font-semibold">₹{priceBreakdown.operatorCharge}</span>
          </div>
          <div className="flex justify-between">
            <span>Transport & Mobilization Fee</span>
            <span className="font-semibold">₹{priceBreakdown.transportFee}</span>
          </div>
          <div className="flex justify-between text-emerald-800 font-semibold">
            <span>Platform Service Fee</span>
            <span>₹0 (Free Pilot)</span>
          </div>

          <div className="pt-2 border-t border-[#36513D]/20 flex justify-between text-base font-extrabold text-[#36513D]">
            <span>Total Payable</span>
            <span className="text-lg">₹{priceBreakdown.estimatedTotal.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </Card>

      {/* Payment Note */}
      <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-xs text-amber-900">
        <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
        <div>
          <strong className="block font-bold">No Prepayment Required</strong>
          <span>Pay directly to the machine provider after job completion via cash or UPI. (Demo mode active)</span>
        </div>
      </div>

      <Button
        fullWidth
        size="lg"
        variant="primary"
        loading={loading}
        icon={<CheckCircle2 className="w-5 h-5" />}
        onClick={handleConfirm}
      >
        Confirm Booking
      </Button>

    </div>
  );
};
