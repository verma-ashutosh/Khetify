import React from 'react';
import { useApp } from '../../state/AppContext';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { StatusChip } from '../../components/StatusChip';
import { History, Star, RotateCcw, Calendar } from 'lucide-react';

export const PastBookings: React.FC<{ onBookAgain: () => void }> = ({ onBookAgain }) => {
  const { bookings, providers, setDraftJob } = useApp();

  const completedBookings = bookings.filter((b) =>
    ['FARMER_CONFIRMED', 'JOB_COMPLETED', 'CANCELLED'].includes(b.status)
  );

  const handleRebook = (b: typeof bookings[0]) => {
    setDraftJob({
      jobType: b.jobType,
      cropType: b.cropType,
      areaAcres: b.areaAcres,
      date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      timeSlot: b.timeSlot
    });
    onBookAgain();
  };

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto space-y-5 pb-24">
      
      <div className="space-y-1">
        <h2 className="text-xl font-extrabold text-[#273C2D] flex items-center gap-2">
          <History className="w-5 h-5 text-[#36513D]" />
          Past Farm Bookings
        </h2>
        <p className="text-xs text-slate-600">History of your past machine bookings and completed work</p>
      </div>

      {completedBookings.length === 0 ? (
        <Card padding="lg" className="text-center space-y-2 border-slate-200">
          <p className="text-sm text-slate-500">No completed bookings yet.</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {completedBookings.map((b) => {
            const provider = providers.find((p) => p.id === b.providerId) || providers[0];

            return (
              <Card key={b.id} padding="md" className="space-y-3 border-slate-200 shadow-soft">
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-sm text-slate-900">#{b.id}</span>
                  <StatusChip status={b.status} size="sm" />
                </div>

                <div className="flex items-center gap-3">
                  <img
                    src={provider.avatar || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150'}
                    alt={provider.name}
                    className="w-10 h-10 rounded-xl object-cover"
                  />
                  <div>
                    <h3 className="font-bold text-xs text-slate-900">{provider.name}</h3>
                    <p className="text-[11px] text-slate-500">
                      {b.jobType} • {b.areaAcres} Acres ({b.cropType})
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-600 bg-slate-50 p-2 rounded-xl">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    {b.date}
                  </span>
                  <span className="font-bold text-[#36513D]">
                    ₹{(b.confirmedTotal || b.estimatedTotal).toLocaleString('en-IN')}
                  </span>
                </div>

                {b.rating && (
                  <div className="flex items-center gap-1 text-xs text-amber-600 font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    <span>Your rating: {b.rating}/5</span>
                    {b.review && <span className="text-slate-500 font-normal italic">"{b.review}"</span>}
                  </div>
                )}

                <Button
                  size="sm"
                  variant="outline"
                  fullWidth
                  icon={<RotateCcw className="w-4 h-4" />}
                  onClick={() => handleRebook(b)}
                >
                  Book Again
                </Button>
              </Card>
            );
          })}
        </div>
      )}

    </div>
  );
};
