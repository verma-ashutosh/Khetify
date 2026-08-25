import React from 'react';
import { useApp } from '../../state/AppContext';
import { Card } from '../../components/Card';
import { IndianRupee, Award, Star, Calendar, CheckCircle2 } from 'lucide-react';

export const ProviderEarnings: React.FC = () => {
  const { currentProvider, bookings } = useApp();

  const providerBookings = bookings.filter((b) => b.providerId === currentProvider.id);
  const completedJobs = providerBookings.filter((b) =>
    ['JOB_COMPLETED', 'FARMER_CONFIRMED'].includes(b.status)
  );

  const totalEarnings = completedJobs.reduce(
    (sum, b) => sum + (b.confirmedTotal || b.estimatedTotal),
    0
  );

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto space-y-5 pb-24">
      
      <div className="space-y-1">
        <h2 className="text-xl font-extrabold text-[#273C2D] flex items-center gap-2">
          <IndianRupee className="w-5 h-5 text-[#36513D]" />
          Provider Earnings & Payouts
        </h2>
        <p className="text-xs text-slate-600">Earnings summary for {currentProvider.name}</p>
      </div>

      {/* Hero Stat Box */}
      <Card padding="lg" className="bg-[#36513D] text-white space-y-3 shadow-lg">
        <span className="text-xs text-emerald-200 uppercase tracking-wider font-bold">Cumulative Earnings</span>
        <div className="text-3xl font-extrabold text-[#F2A33C] flex items-center">
          ₹{totalEarnings.toLocaleString('en-IN')}
        </div>
        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-emerald-800 text-xs">
          <div>
            <span className="text-emerald-200 block">Completed Jobs</span>
            <span className="font-extrabold text-white text-base">{completedJobs.length}</span>
          </div>
          <div>
            <span className="text-emerald-200 block">Platform Fee Paid</span>
            <span className="font-extrabold text-emerald-300 text-base">₹0 (Free Pilot)</span>
          </div>
        </div>
      </Card>

      {/* Completed Jobs History */}
      <div className="space-y-3">
        <h3 className="font-extrabold text-base text-[#273C2D]">Completed Work History</h3>

        {completedJobs.length === 0 ? (
          <Card padding="md" className="text-center text-xs text-slate-500 bg-slate-50 border-dashed">
            No completed jobs logged yet.
          </Card>
        ) : (
          <div className="space-y-3">
            {completedJobs.map((b) => (
              <Card key={b.id} padding="md" className="space-y-2 border-slate-200 shadow-soft">
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-xs text-slate-900">Job #{b.id}</span>
                  <span className="text-sm font-extrabold text-[#36513D]">
                    ₹{(b.confirmedTotal || b.estimatedTotal).toLocaleString('en-IN')}
                  </span>
                </div>

                <p className="text-xs font-bold text-slate-800">
                  {b.jobType} • {b.areaAcres} Acres ({b.cropType})
                </p>

                <div className="flex items-center justify-between text-xs text-slate-500 pt-1 border-t border-slate-100">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    {b.date}
                  </span>
                  <span className="flex items-center gap-1 text-emerald-700 font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Paid Cash / UPI
                  </span>
                </div>

                {b.rating && (
                  <div className="flex items-center gap-1 text-xs text-amber-600 font-bold pt-1">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    <span>Farmer rating: {b.rating}/5</span>
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
