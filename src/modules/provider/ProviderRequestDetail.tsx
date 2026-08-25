import React from 'react';
import { useApp } from '../../state/AppContext';
import { Booking } from '../../models/types';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { MapPin, Calendar, Clock, CheckCircle2, XCircle, Phone } from 'lucide-react';

interface ProviderRequestDetailProps {
  booking: Booking;
  onAcceptSuccess: () => void;
  onBack: () => void;
}

export const ProviderRequestDetail: React.FC<ProviderRequestDetailProps> = ({
  booking,
  onAcceptSuccess,
  onBack
}) => {
  const { farmers, locations, updateBookingStatus, cancelBooking } = useApp();

  const farmer = farmers.find((f) => f.id === booking.farmerId) || farmers[0];
  const loc = locations.find((l) => l.id === booking.locationId) || locations[0];

  const handleAccept = () => {
    updateBookingStatus(booking.id, 'ACCEPTED', 'Accepted by provider');
    onAcceptSuccess();
  };

  const handleReject = () => {
    cancelBooking(booking.id, 'Rejected by provider');
    onBack();
  };

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto space-y-5">
      
      <button onClick={onBack} className="text-xs font-semibold text-[#36513D] hover:underline">
        ← Back to Dashboard
      </button>

      <div className="space-y-1">
        <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-blue-100 text-blue-900">
          New Booking Request #{booking.id}
        </span>
        <h2 className="text-xl font-extrabold text-[#273C2D]">Request Details</h2>
      </div>

      {/* Farmer Info */}
      <Card padding="md" className="space-y-3 border-slate-200">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <div>
            <h3 className="font-extrabold text-sm text-slate-900">{farmer.name}</h3>
            <p className="text-xs text-slate-500 flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-slate-400" />
              {farmer.phone}
            </p>
          </div>
          <a
            href={`tel:${farmer.phone}`}
            className="px-3 py-1.5 rounded-lg bg-[#36513D] text-white text-xs font-bold flex items-center gap-1"
          >
            Call
          </a>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-slate-700">
          <MapPin className="w-4 h-4 text-[#F2A33C] shrink-0" />
          <span>Farm Site: <strong>{loc.name}</strong></span>
        </div>
      </Card>

      {/* Job Specifications */}
      <Card padding="md" className="space-y-3 border-slate-200">
        <h3 className="font-bold text-sm text-slate-900">Job Specifications</h3>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
            <span className="text-slate-500 block">Job Type</span>
            <span className="font-extrabold text-slate-900">{booking.jobType}</span>
          </div>
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
            <span className="text-slate-500 block">Area (Acres)</span>
            <span className="font-extrabold text-slate-900">{booking.areaAcres} Acres</span>
          </div>
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
            <span className="text-slate-500 block">Target Crop</span>
            <span className="font-extrabold text-slate-900">{booking.cropType}</span>
          </div>
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
            <span className="text-slate-500 block">Time Slot</span>
            <span className="font-extrabold text-slate-900">{booking.timeSlot}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-slate-700 pt-1">
          <Calendar className="w-4 h-4 text-[#36513D]" />
          <span>Requested Date: <strong>{booking.date}</strong></span>
        </div>
      </Card>

      {/* Earnings Callout */}
      <Card padding="md" className="bg-[#EBF2EC] border-[#36513D]/30 space-y-1">
        <span className="text-xs text-[#36513D] font-bold">Estimated Provider Earnings</span>
        <div className="text-2xl font-extrabold text-[#36513D]">
          ₹{booking.estimatedTotal.toLocaleString('en-IN')}
        </div>
        <p className="text-[11px] text-slate-600">Payment collected directly in cash / UPI after work completion.</p>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-3 pt-2">
        <Button
          fullWidth
          size="lg"
          variant="danger"
          icon={<XCircle className="w-5 h-5" />}
          onClick={handleReject}
        >
          Reject Request
        </Button>
        <Button
          fullWidth
          size="lg"
          variant="primary"
          icon={<CheckCircle2 className="w-5 h-5" />}
          onClick={handleAccept}
        >
          Accept Request
        </Button>
      </div>

    </div>
  );
};
