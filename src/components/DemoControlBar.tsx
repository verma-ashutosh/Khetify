import React, { useEffect } from 'react';
import { useApp } from '../state/AppContext';
import { Play, Pause, Zap, ArrowRight, RotateCcw } from 'lucide-react';
import { BookingStatus } from '../models/types';

export const DemoControlBar: React.FC<{ onNavigate?: (path: string) => void }> = ({ onNavigate }) => {
  const {
    bookings,
    updateBookingStatus,
    isAutoSimulating,
    setIsAutoSimulating,
    resetDemoData,
    role,
    setRole
  } = useApp();

  const activeBooking = bookings.find(
    (b) => !['FARMER_CONFIRMED', 'CANCELLED'].includes(b.status)
  );

  // Handle auto simulation sequence
  useEffect(() => {
    if (!isAutoSimulating || !activeBooking) return;

    const sequence: BookingStatus[] = [
      'PENDING_PROVIDER',
      'ACCEPTED',
      'ON_THE_WAY',
      'ARRIVED',
      'JOB_STARTED',
      'JOB_COMPLETED',
      'FARMER_CONFIRMED'
    ];

    const currentIdx = sequence.indexOf(activeBooking.status);
    if (currentIdx === -1 || currentIdx >= sequence.length - 1) {
      setIsAutoSimulating(false);
      return;
    }

    const timer = setTimeout(() => {
      const nextStatus = sequence[currentIdx + 1];
      updateBookingStatus(activeBooking.id, nextStatus, `Auto-simulated step: ${nextStatus}`);
    }, 3000);

    return () => clearTimeout(timer);
  }, [isAutoSimulating, activeBooking, updateBookingStatus, setIsAutoSimulating]);

  return (
    <div className="bg-[#273C2D] text-emerald-100 py-2 px-3 text-xs border-b border-emerald-800/60 shadow-inner flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <span className="flex items-center gap-1 font-bold text-[#F2A33C]">
          <Zap className="w-3.5 h-3.5 fill-current" />
          Hero Demo Mode
        </span>
        <span className="hidden sm:inline text-emerald-300/80">•</span>
        <span className="hidden sm:inline text-emerald-200">Odisha Pilot MVP</span>
      </div>

      <div className="flex items-center gap-2">
        {activeBooking && (
          <button
            onClick={() => setIsAutoSimulating(!isAutoSimulating)}
            className={`px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1 transition ${
              isAutoSimulating
                ? 'bg-amber-500 text-slate-950 animate-pulse'
                : 'bg-emerald-800/80 text-emerald-100 hover:bg-emerald-700'
            }`}
            title="Auto-advance provider statuses every 3s"
          >
            {isAutoSimulating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isAutoSimulating ? 'Simulating Progress...' : 'Simulate Provider Steps'}</span>
          </button>
        )}

        {role !== 'provider' && (
          <button
            onClick={() => {
              setRole('provider');
              if (onNavigate) onNavigate('/provider');
            }}
            className="px-2 py-1 rounded bg-white/10 hover:bg-white/20 text-white flex items-center gap-1"
          >
            <span>View as Provider</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        )}

        <button
          onClick={resetDemoData}
          className="p-1 text-emerald-300 hover:text-white"
          title="Reset to seed data"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
