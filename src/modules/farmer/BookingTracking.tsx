import React, { useState } from 'react';
import { useApp } from '../../state/AppContext';
import { BookingStatus } from '../../models/types';
import { getStatusStepIndex } from '../../services/stateMachine';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { StatusChip } from '../../components/StatusChip';
import { Phone, Star, ShieldCheck, MapPin, Zap, Award, HelpCircle, CheckCircle2, Play } from 'lucide-react';

export const BookingTracking: React.FC<{ onNavigateToHistory?: () => void }> = ({ onNavigateToHistory }) => {
  const { bookings, providers, updateBookingStatus, rateBooking } = useApp();

  // Find active booking or completed booking
  const activeBooking = bookings.find((b) => b.status !== 'CANCELLED') || bookings[0];
  const provider = providers.find((p) => p.id === activeBooking?.providerId) || providers[0];

  const [ratingInput, setRatingInput] = useState<number>(5);
  const [reviewInput, setReviewInput] = useState<string>('Excellent and timely rotavator service for paddy field.');
  const [showRatingModal, setShowRatingModal] = useState<boolean>(false);
  const [showHelpModal, setShowHelpModal] = useState<boolean>(false);

  if (!activeBooking) {
    return (
      <div className="p-6 text-center space-y-4 max-w-lg mx-auto">
        <p className="text-slate-600">No active bookings found.</p>
      </div>
    );
  }

  const currentStep = getStatusStepIndex(activeBooking.status);

  const steps: { status: BookingStatus; title: string; desc: string }[] = [
    { status: 'PENDING_PROVIDER', title: 'Request Sent', desc: 'Waiting for provider acceptance' },
    { status: 'ACCEPTED', title: 'Job Accepted', desc: `Accepted by ${provider.name}` },
    { status: 'ON_THE_WAY', title: 'On The Way', desc: 'Provider dispatched equipment' },
    { status: 'ARRIVED', title: 'Arrived at Farm', desc: 'Provider reached field site' },
    { status: 'JOB_STARTED', title: 'Work Started', desc: 'Ploughing / spraying in progress' },
    { status: 'JOB_COMPLETED', title: 'Work Completed', desc: 'Equipment work finished' },
    { status: 'FARMER_CONFIRMED', title: 'Farmer Confirmed', desc: 'Paid & rated provider' }
  ];

  const handleSimulateNextStep = () => {
    const sequence: BookingStatus[] = [
      'PENDING_PROVIDER',
      'ACCEPTED',
      'ON_THE_WAY',
      'ARRIVED',
      'JOB_STARTED',
      'JOB_COMPLETED',
      'FARMER_CONFIRMED'
    ];
    const idx = sequence.indexOf(activeBooking.status);
    if (idx >= 0 && idx < sequence.length - 1) {
      const next = sequence[idx + 1];
      updateBookingStatus(activeBooking.id, next, `Manual simulation to ${next}`);
    }
  };

  const handleConfirmAndRate = () => {
    rateBooking(activeBooking.id, ratingInput, reviewInput);
    if (activeBooking.status === 'JOB_COMPLETED') {
      updateBookingStatus(activeBooking.id, 'FARMER_CONFIRMED', 'Farmer verified completion & paid');
    }
    setShowRatingModal(false);
    if (onNavigateToHistory) onNavigateToHistory();
  };

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto space-y-5 pb-24">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-extrabold text-[#273C2D]">Booking #{activeBooking.id}</h2>
            <StatusChip status={activeBooking.status} size="sm" />
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            {activeBooking.jobType} • {activeBooking.areaAcres} Acres ({activeBooking.cropType})
          </p>
        </div>

        <button
          onClick={() => setShowHelpModal(true)}
          className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1 p-2 rounded-lg bg-white border border-slate-200"
        >
          <HelpCircle className="w-4 h-4 text-[#F2A33C]" />
          <span>Help</span>
        </button>
      </div>

      {/* Hero Demo Progress Button */}
      <div className="bg-[#273C2D] text-white p-3 rounded-xl shadow-md flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-[#F2A33C] fill-current" />
          <span>Demo Status Controls</span>
        </div>
        <button
          onClick={handleSimulateNextStep}
          disabled={activeBooking.status === 'FARMER_CONFIRMED'}
          className="px-3 py-1.5 rounded-lg bg-[#F2A33C] text-[#273C2D] font-extrabold hover:bg-amber-400 transition flex items-center gap-1 disabled:opacity-50"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          Simulate Next Step
        </button>
      </div>

      {/* Provider Card */}
      <Card padding="md" className="space-y-3 border-slate-200 shadow-soft">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={provider.avatar || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150'}
              alt={provider.name}
              className="w-12 h-12 rounded-xl object-cover"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-extrabold text-sm text-slate-900">{provider.name}</h3>
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
              </div>
              <p className="text-xs text-slate-500">{provider.distanceKm} km away • {provider.phone}</p>
            </div>
          </div>

          <a
            href={`tel:${provider.phone}`}
            className="w-10 h-10 rounded-full bg-[#36513D] text-white flex items-center justify-center shadow hover:bg-[#273C2D] transition touch-target"
            title="Call provider"
          >
            <Phone className="w-5 h-5" />
          </a>
        </div>
      </Card>

      {/* Live Timeline Stepper */}
      <Card padding="lg" className="space-y-4 border-slate-200">
        <h3 className="font-bold text-sm text-slate-900">Job Status Timeline</h3>

        <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
          {steps.map((st, idx) => {
            const isDone = idx <= currentStep;
            const isCurrent = idx === currentStep;

            return (
              <div key={st.status} className="relative flex items-start justify-between group">
                
                {/* Node Bullet */}
                <div
                  className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold transition-all ${
                    isCurrent
                      ? 'bg-[#36513D] text-white ring-4 ring-[#36513D]/20 animate-pulse'
                      : isDone
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 border-2 border-slate-300 text-slate-400'
                  }`}
                >
                  {isDone ? '✓' : idx + 1}
                </div>

                {/* Text Content */}
                <div>
                  <h4 className={`text-xs font-extrabold ${isCurrent ? 'text-[#36513D]' : isDone ? 'text-slate-900' : 'text-slate-400'}`}>
                    {st.title}
                  </h4>
                  <p className="text-[11px] text-slate-500">{st.desc}</p>
                </div>

                {isCurrent && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-900">
                    Active
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* Completion CTA Action */}
      {(activeBooking.status === 'JOB_COMPLETED' || activeBooking.status === 'FARMER_CONFIRMED') && (
        <Card padding="md" className="bg-emerald-50 border-emerald-300 space-y-3">
          <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
            <Award className="w-5 h-5 text-[#F2A33C]" />
            <span>Job Completed by Provider!</span>
          </div>

          <p className="text-xs text-emerald-800">
            Please confirm work completion and rate your experience with {provider.name}.
          </p>

          <Button
            fullWidth
            variant="accent"
            icon={<CheckCircle2 className="w-5 h-5" />}
            onClick={() => setShowRatingModal(true)}
          >
            {activeBooking.status === 'FARMER_CONFIRMED' ? 'View / Update Rating' : 'Confirm Work & Rate Provider'}
          </Button>
        </Card>
      )}

      {/* Rating & Review Modal */}
      {showRatingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl space-y-4 border border-slate-100">
            <div className="text-center space-y-1">
              <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
                <Star className="w-7 h-7 fill-amber-500" />
              </div>
              <h3 className="font-extrabold text-lg text-slate-900">Rate Provider Performance</h3>
              <p className="text-xs text-slate-500">How was the job completed by {provider.name}?</p>
            </div>

            {/* Star Rating selector */}
            <div className="flex justify-center gap-2 py-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRatingInput(star)}
                  className="p-1 transition transform hover:scale-110"
                >
                  <Star
                    className={`w-8 h-8 ${
                      star <= ratingInput
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate-300'
                    }`}
                  />
                </button>
              ))}
            </div>

            <textarea
              rows={3}
              value={reviewInput}
              onChange={(e) => setReviewInput(e.target.value)}
              placeholder="Write a brief comment about machine quality, punctuality, and behavior..."
              className="w-full p-3 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#36513D] focus:outline-none"
            />

            <div className="flex gap-2">
              <Button variant="secondary" fullWidth onClick={() => setShowRatingModal(false)}>
                Cancel
              </Button>
              <Button variant="primary" fullWidth onClick={handleConfirmAndRate}>
                Submit Rating
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Help Modal */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl space-y-4">
            <h3 className="font-extrabold text-lg text-slate-900">Khetify Support</h3>
            <p className="text-xs text-slate-600">Need help with your booking in Odisha?</p>
            
            <div className="space-y-2 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <strong className="block text-slate-800 font-bold">Helpline (Toll Free):</strong>
                <span>1800-123-KHET (1800-123-5438)</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <strong className="block text-slate-800 font-bold">Odisha Pilot Support:</strong>
                <span>Cuttack / Khordha Regional Field Officer</span>
              </div>
            </div>

            <Button variant="secondary" fullWidth onClick={() => setShowHelpModal(false)}>
              Close
            </Button>
          </div>
        </div>
      )}

    </div>
  );
};
