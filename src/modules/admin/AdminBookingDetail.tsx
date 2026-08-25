import React, { useState } from 'react';
import { useApp } from '../../state/AppContext';
import { Booking, BookingStatus } from '../../models/types';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { StatusChip } from '../../components/StatusChip';
import { ShieldAlert, RefreshCw } from 'lucide-react';

interface AdminBookingDetailProps {
  booking: Booking;
  onBack: () => void;
}

export const AdminBookingDetail: React.FC<AdminBookingDetailProps> = ({ booking, onBack }) => {
  const { farmers, providers, locations, updateBookingStatus, cancelBooking } = useApp();
  const [overrideStatus, setOverrideStatus] = useState<BookingStatus>(booking.status);

  const farmer = farmers.find((f) => f.id === booking.farmerId) || farmers[0];
  const provider = providers.find((p) => p.id === booking.providerId) || providers[0];
  const loc = locations.find((l) => l.id === booking.locationId) || locations[0];

  const handleApplyOverride = () => {
    if (overrideStatus === 'CANCELLED') {
      cancelBooking(booking.id, 'Admin manual cancellation override');
    } else {
      updateBookingStatus(booking.id, overrideStatus, `Admin status override to ${overrideStatus}`);
    }
  };

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto space-y-5 pb-24">
      
      <button onClick={onBack} className="text-xs font-semibold text-[#36513D] hover:underline">
        ← Back to Admin Overview
      </button>

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Admin Override: #{booking.id}</h2>
          <p className="text-xs text-slate-500">Created: {new Date(booking.createdAt).toLocaleString()}</p>
        </div>
        <StatusChip status={booking.status} />
      </div>

      <Card padding="md" className="space-y-3 border-slate-200">
        <div className="text-xs space-y-1">
          <div className="flex justify-between">
            <span className="text-slate-500">Farmer:</span>
            <span className="font-bold text-slate-900">{farmer.name} ({farmer.phone})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Provider:</span>
            <span className="font-bold text-slate-900">{provider.name} ({provider.phone})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Location:</span>
            <span className="font-bold text-slate-900">{loc.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Job:</span>
            <span className="font-bold text-slate-900">{booking.jobType} • {booking.areaAcres} Acres ({booking.cropType})</span>
          </div>
          <div className="flex justify-between text-sm font-extrabold text-[#36513D] pt-2 border-t">
            <span>Total Cost</span>
            <span>₹{booking.estimatedTotal.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </Card>

      {/* Admin Status Manual Override */}
      <Card padding="md" className="space-y-3 border-rose-300 bg-rose-50/50">
        <div className="flex items-center gap-2 text-rose-900 font-bold text-sm">
          <ShieldAlert className="w-5 h-5 text-rose-700" />
          <span>Manual Status Override</span>
        </div>

        <p className="text-xs text-slate-600">
          Force change booking state to resolve edge cases or disputes:
        </p>

        <select
          value={overrideStatus}
          onChange={(e) => setOverrideStatus(e.target.value as BookingStatus)}
          className="w-full p-3 text-xs font-bold rounded-xl border border-slate-300 bg-white"
        >
          {[
            'PENDING_PROVIDER',
            'ACCEPTED',
            'ON_THE_WAY',
            'ARRIVED',
            'JOB_STARTED',
            'JOB_COMPLETED',
            'FARMER_CONFIRMED',
            'DISPUTED',
            'CANCELLED'
          ].map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>

        <Button
          fullWidth
          variant="danger"
          icon={<RefreshCw className="w-4 h-4" />}
          onClick={handleApplyOverride}
        >
          Apply Admin Override
        </Button>
      </Card>

    </div>
  );
};
