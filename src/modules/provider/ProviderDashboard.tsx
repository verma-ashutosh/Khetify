import React from 'react';
import { useApp } from '../../state/AppContext';
import { Booking } from '../../models/types';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { StatusChip } from '../../components/StatusChip';
import { Tractor, IndianRupee, ArrowRight, MapPin, Calendar, Clock } from 'lucide-react';

interface ProviderDashboardProps {
  onSelectRequest: (b: Booking) => void;
  onSelectJob: (b: Booking) => void;
  onViewEarnings: () => void;
}

export const ProviderDashboard: React.FC<ProviderDashboardProps> = ({
  onSelectRequest,
  onSelectJob,
  onViewEarnings
}) => {
  const { currentProvider, bookings, farmers, locations } = useApp();

  // Filter bookings for this provider
  const providerBookings = bookings.filter((b) => b.providerId === currentProvider.id);

  const pendingRequests = providerBookings.filter((b) =>
    ['PENDING_PROVIDER', 'REQUESTED'].includes(b.status)
  );

  const activeJobs = providerBookings.filter((b) =>
    ['ACCEPTED', 'ON_THE_WAY', 'ARRIVED', 'JOB_STARTED'].includes(b.status)
  );

  const completedJobs = providerBookings.filter((b) =>
    ['JOB_COMPLETED', 'FARMER_CONFIRMED'].includes(b.status)
  );

  const totalEarnings = completedJobs.reduce((sum, b) => sum + (b.confirmedTotal || b.estimatedTotal), 0);

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto space-y-5 pb-24">
      
      {/* Header Profile Summary */}
      <div className="bg-[#36513D] text-white p-4 rounded-2xl shadow-md space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#F2A33C] text-[#273C2D] flex items-center justify-center font-bold shadow">
              <Tractor className="w-7 h-7 stroke-[2.5]" />
            </div>
            <div>
              <h2 className="font-extrabold text-base">{currentProvider.name}</h2>
              <p className="text-xs text-emerald-200">Rate: ₹{currentProvider.ratePerAcre}/acre • {currentProvider.verificationLevel}</p>
            </div>
          </div>

          <button
            onClick={onViewEarnings}
            className="text-right p-2 rounded-xl bg-white/10 hover:bg-white/20 transition"
          >
            <span className="text-[10px] text-emerald-200 block">Total Earnings</span>
            <span className="text-sm font-extrabold text-[#F2A33C] flex items-center gap-0.5">
              <IndianRupee className="w-3.5 h-3.5" />
              {totalEarnings.toLocaleString('en-IN')}
            </span>
          </button>
        </div>
      </div>

      {/* New Requests Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-base text-[#273C2D] flex items-center gap-2">
            <span>New Booking Requests</span>
            {pendingRequests.length > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white text-xs font-bold animate-pulse">
                {pendingRequests.length}
              </span>
            )}
          </h3>
        </div>

        {pendingRequests.length === 0 ? (
          <Card padding="md" className="text-center text-xs text-slate-500 bg-slate-50 border-dashed">
            No new pending booking requests.
          </Card>
        ) : (
          <div className="space-y-3">
            {pendingRequests.map((b) => {
              const farmer = farmers.find((f) => f.id === b.farmerId) || farmers[0];
              const loc = locations.find((l) => l.id === b.locationId) || locations[0];

              return (
                <Card
                  key={b.id}
                  variant="interactive"
                  padding="md"
                  onClick={() => onSelectRequest(b)}
                  className="space-y-3 border-l-4 border-l-rose-500 border-slate-200"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-xs text-slate-900">#{b.id}</span>
                    <span className="text-xs font-bold text-emerald-700">₹{b.estimatedTotal.toLocaleString('en-IN')}</span>
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs font-extrabold text-slate-800">
                      {b.jobType} • {b.areaAcres} Acres ({b.cropType})
                    </p>
                    <p className="text-[11px] text-slate-600 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#F2A33C]" />
                      Farmer: {farmer.name} ({loc.name.split(',')[0]})
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                    <span className="text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {b.date} ({b.timeSlot})
                    </span>
                    <Button size="sm" variant="accent" icon={<ArrowRight className="w-4 h-4" />}>
                      Review & Accept
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* Today's Active Jobs Section */}
      <div className="space-y-3">
        <h3 className="font-extrabold text-base text-[#273C2D]">Today's Active Jobs</h3>

        {activeJobs.length === 0 ? (
          <Card padding="md" className="text-center text-xs text-slate-500 bg-slate-50 border-dashed">
            No active jobs in progress today.
          </Card>
        ) : (
          <div className="space-y-3">
            {activeJobs.map((b) => {
              const farmer = farmers.find((f) => f.id === b.farmerId) || farmers[0];

              return (
                <Card
                  key={b.id}
                  variant="interactive"
                  padding="md"
                  onClick={() => onSelectJob(b)}
                  className="space-y-3 border-l-4 border-l-[#36513D] border-slate-200"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-xs text-slate-900">#{b.id}</span>
                    <StatusChip status={b.status} size="sm" />
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs font-extrabold text-slate-800">
                      {b.jobType} ({b.areaAcres} Acres)
                    </p>
                    <p className="text-[11px] text-slate-600">Farmer: {farmer.name} • {farmer.phone}</p>
                  </div>

                  <Button size="sm" variant="primary" fullWidth icon={<Clock className="w-4 h-4" />}>
                    Update Status Stepper
                  </Button>
                </Card>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
};
