import React from 'react';
import { useApp } from '../../state/AppContext';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

export const AdminDisputes: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { bookings, farmers, providers, updateBookingStatus } = useApp();

  const disputedBookings = bookings.filter((b) => b.status === 'DISPUTED');

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto space-y-5 pb-24">
      
      <button onClick={onBack} className="text-xs font-semibold text-[#36513D] hover:underline">
        ← Back to Overview
      </button>

      <div className="space-y-1">
        <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-rose-600" />
          Dispute Escalation Queue
        </h2>
        <p className="text-xs text-slate-500">Review and resolve service quality or billing disputes</p>
      </div>

      {disputedBookings.length === 0 ? (
        <Card padding="lg" className="text-center space-y-2 border-slate-200">
          <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
          <h3 className="font-bold text-sm text-slate-800">Zero Active Disputes</h3>
          <p className="text-xs text-slate-500">All bookings in Odisha are currently running smoothly without open grievances.</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {disputedBookings.map((b) => {
            const farmer = farmers.find((f) => f.id === b.farmerId) || farmers[0];
            const provider = providers.find((p) => p.id === b.providerId) || providers[0];

            return (
              <Card key={b.id} padding="md" className="space-y-3 border-rose-300 bg-rose-50/40">
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-xs text-rose-900">Dispute #{b.id}</span>
                  <span className="text-xs font-bold text-slate-700">₹{b.estimatedTotal.toLocaleString('en-IN')}</span>
                </div>

                <div className="text-xs space-y-1 text-slate-800">
                  <p>Farmer: <strong>{farmer.name}</strong> • Provider: <strong>{provider.name}</strong></p>
                  <p>Issue: <span className="italic text-rose-800 font-semibold">{b.disputeReason || 'Service delay / acreage disagreement'}</span></p>
                </div>

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="primary"
                    fullWidth
                    onClick={() => updateBookingStatus(b.id, 'FARMER_CONFIRMED', 'Admin resolved dispute in favor of completion')}
                  >
                    Resolve as Completed
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    fullWidth
                    onClick={() => updateBookingStatus(b.id, 'CANCELLED', 'Admin cancelled dispute and refunded')}
                  >
                    Cancel Booking
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

    </div>
  );
};
