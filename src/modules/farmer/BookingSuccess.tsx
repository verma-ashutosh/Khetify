import React from 'react';
import { useApp } from '../../state/AppContext';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { CheckCircle2, Clock, ArrowRight, Smartphone } from 'lucide-react';

export const BookingSuccess: React.FC<{ onTrackJob: () => void }> = ({ onTrackJob }) => {
  const { bookings, providers } = useApp();
  const latestBooking = bookings[0];
  const provider = providers.find((p) => p.id === latestBooking?.providerId) || providers[0];

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto space-y-6 text-center">
      
      {/* Success Icon */}
      <div className="w-20 h-20 rounded-full bg-emerald-100 text-[#36513D] flex items-center justify-center mx-auto shadow-lg animate-in zoom-in">
        <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
      </div>

      <div className="space-y-1">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
          Booking Submitted
        </span>
        <h2 className="text-2xl font-extrabold text-[#273C2D]">Booking ID #{latestBooking?.id || 'KHT-8821'}</h2>
        <p className="text-xs text-slate-600">
          Your request has been dispatched to {provider.name}.
        </p>
      </div>

      {/* Booking Details Card */}
      <Card padding="lg" className="space-y-3 text-left border-slate-200 shadow-soft">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
          <img
            src={provider.avatar || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150'}
            alt={provider.name}
            className="w-12 h-12 rounded-xl object-cover"
          />
          <div>
            <h3 className="font-extrabold text-sm text-slate-900">{provider.name}</h3>
            <p className="text-xs text-slate-500">Phone: {provider.phone}</p>
          </div>
        </div>

        <div className="space-y-1.5 text-xs">
          <div className="flex justify-between">
            <span className="text-slate-500">Job Type</span>
            <span className="font-bold text-slate-800">{latestBooking?.jobType} ({latestBooking?.areaAcres} Acres)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Date & Slot</span>
            <span className="font-bold text-slate-800">{latestBooking?.date} • {latestBooking?.timeSlot}</span>
          </div>
          <div className="flex justify-between text-sm font-extrabold text-[#36513D] pt-2 border-t border-slate-100">
            <span>Estimated Total</span>
            <span>₹{latestBooking?.estimatedTotal?.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </Card>

      {/* Demo Multi-tab notice */}
      <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-left text-xs text-blue-900 space-y-1">
        <p className="font-bold flex items-center gap-1.5">
          <Smartphone className="w-4 h-4 text-blue-700" />
          Multi-Tab Live Sync Demo
        </p>
        <p className="text-[11px] text-blue-800">
          Open another browser tab, switch role to <strong>Provider</strong>, and click <strong>Accept</strong> to see live status updates here automatically!
        </p>
      </div>

      <Button
        fullWidth
        size="lg"
        variant="primary"
        icon={<Clock className="w-5 h-5" />}
        onClick={onTrackJob}
      >
        Track Job Progress
      </Button>

    </div>
  );
};
