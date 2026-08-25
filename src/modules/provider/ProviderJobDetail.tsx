import React from 'react';
import { useApp } from '../../state/AppContext';
import { Booking, BookingStatus } from '../../models/types';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { StatusChip } from '../../components/StatusChip';
import { Phone, MapPin, Truck, Play, CheckCircle2, Award } from 'lucide-react';

interface ProviderJobDetailProps {
  booking: Booking;
  onBack: () => void;
}

export const ProviderJobDetail: React.FC<ProviderJobDetailProps> = ({ booking, onBack }) => {
  const { farmers, locations, updateBookingStatus, bookings } = useApp();

  // Find latest state of this booking
  const latestBooking = bookings.find((b) => b.id === booking.id) || booking;
  const farmer = farmers.find((f) => f.id === latestBooking.farmerId) || farmers[0];
  const loc = locations.find((l) => l.id === latestBooking.locationId) || locations[0];

  const handleAdvanceStatus = (nextStatus: BookingStatus, note: string) => {
    updateBookingStatus(latestBooking.id, nextStatus, note);
  };

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto space-y-5 pb-24">
      
      <button onClick={onBack} className="text-xs font-semibold text-[#36513D] hover:underline">
        ← Back to Dashboard
      </button>

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-[#273C2D]">Job #{latestBooking.id}</h2>
          <p className="text-xs text-slate-500">{latestBooking.jobType} ({latestBooking.areaAcres} Acres)</p>
        </div>
        <StatusChip status={latestBooking.status} size="sm" />
      </div>

      {/* Farmer Contact Card */}
      <Card padding="md" className="space-y-3 border-slate-200 shadow-soft">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <div>
            <h3 className="font-extrabold text-sm text-slate-900">{farmer.name}</h3>
            <p className="text-xs text-slate-500">{farmer.phone}</p>
          </div>
          <a
            href={`tel:${farmer.phone}`}
            className="w-10 h-10 rounded-full bg-[#36513D] text-white flex items-center justify-center shadow"
            title="Call Farmer"
          >
            <Phone className="w-5 h-5" />
          </a>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-slate-700">
          <MapPin className="w-4 h-4 text-[#F2A33C] shrink-0" />
          <span>Location: {loc.name}</span>
        </div>
      </Card>

      {/* Interactive Status Stepper Controls */}
      <Card padding="lg" className="space-y-4 border-slate-200">
        <h3 className="font-bold text-sm text-slate-900">Provider Status Stepper Controls</h3>
        <p className="text-xs text-slate-500">
          Tapping these actions updates the farmer's live timeline in real-time!
        </p>

        <div className="space-y-3 pt-1">
          
          {/* Step 1: Mark On The Way */}
          <Button
            fullWidth
            size="lg"
            variant={latestBooking.status === 'ACCEPTED' ? 'accent' : 'secondary'}
            disabled={latestBooking.status !== 'ACCEPTED'}
            icon={<Truck className="w-5 h-5" />}
            onClick={() => handleAdvanceStatus('ON_THE_WAY', 'Provider departed with machine')}
          >
            1. Mark "On The Way"
          </Button>

          {/* Step 2: Mark Arrived */}
          <Button
            fullWidth
            size="lg"
            variant={latestBooking.status === 'ON_THE_WAY' ? 'accent' : 'secondary'}
            disabled={latestBooking.status !== 'ON_THE_WAY'}
            icon={<MapPin className="w-5 h-5" />}
            onClick={() => handleAdvanceStatus('ARRIVED', 'Provider reached farm location')}
          >
            2. Mark "Arrived at Field"
          </Button>

          {/* Step 3: Start Job */}
          <Button
            fullWidth
            size="lg"
            variant={latestBooking.status === 'ARRIVED' ? 'accent' : 'secondary'}
            disabled={latestBooking.status !== 'ARRIVED'}
            icon={<Play className="w-5 h-5" />}
            onClick={() => handleAdvanceStatus('JOB_STARTED', 'Tillage / Spraying started')}
          >
            3. "Start Job" (Machine Active)
          </Button>

          {/* Step 4: Complete Job */}
          <Button
            fullWidth
            size="lg"
            variant={latestBooking.status === 'JOB_STARTED' ? 'primary' : 'secondary'}
            disabled={latestBooking.status !== 'JOB_STARTED'}
            icon={<CheckCircle2 className="w-5 h-5" />}
            onClick={() => handleAdvanceStatus('JOB_COMPLETED', '2 acres ploughing finished')}
          >
            4. "Complete Job" & Request Payment
          </Button>

        </div>
      </Card>

      {latestBooking.status === 'FARMER_CONFIRMED' && (
        <Card padding="md" className="bg-emerald-100 border-emerald-300 text-center space-y-1">
          <Award className="w-8 h-8 text-[#36513D] mx-auto" />
          <h4 className="font-extrabold text-sm text-emerald-950">Farmer Confirmed & Paid!</h4>
          <p className="text-xs text-emerald-900">
            Payment received: ₹{(latestBooking.confirmedTotal || latestBooking.estimatedTotal).toLocaleString('en-IN')}
          </p>
        </Card>
      )}

    </div>
  );
};
