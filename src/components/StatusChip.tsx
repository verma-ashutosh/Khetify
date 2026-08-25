import React from 'react';
import { BookingStatus } from '../models/types';
import { getStatusLabel } from '../services/stateMachine';
import { Clock, CheckCircle2, Truck, MapPin, Play, Award, AlertTriangle, XCircle, Hourglass } from 'lucide-react';
import { clsx } from 'clsx';

export interface StatusChipProps {
  status: BookingStatus;
  size?: 'sm' | 'md';
}

export const StatusChip: React.FC<StatusChipProps> = ({ status, size = 'md' }) => {
  const label = getStatusLabel(status);

  const getStatusConfig = () => {
    switch (status) {
      case 'REQUESTED':
        return {
          icon: <Hourglass className="w-3.5 h-3.5" />,
          classes: 'bg-amber-50 text-amber-800 border-amber-200'
        };
      case 'PENDING_PROVIDER':
        return {
          icon: <Clock className="w-3.5 h-3.5 animate-pulse" />,
          classes: 'bg-blue-50 text-blue-800 border-blue-200'
        };
      case 'ACCEPTED':
        return {
          icon: <CheckCircle2 className="w-3.5 h-3.5" />,
          classes: 'bg-emerald-50 text-emerald-800 border-emerald-200'
        };
      case 'ON_THE_WAY':
        return {
          icon: <Truck className="w-3.5 h-3.5 animate-bounce" />,
          classes: 'bg-indigo-50 text-indigo-800 border-indigo-200'
        };
      case 'ARRIVED':
        return {
          icon: <MapPin className="w-3.5 h-3.5" />,
          classes: 'bg-purple-50 text-purple-800 border-purple-200'
        };
      case 'JOB_STARTED':
        return {
          icon: <Play className="w-3.5 h-3.5 text-emerald-600 animate-spin" />,
          classes: 'bg-teal-50 text-teal-800 border-teal-200'
        };
      case 'JOB_COMPLETED':
        return {
          icon: <CheckCircle2 className="w-3.5 h-3.5" />,
          classes: 'bg-green-100 text-green-900 border-green-300'
        };
      case 'FARMER_CONFIRMED':
        return {
          icon: <Award className="w-3.5 h-3.5 text-amber-500" />,
          classes: 'bg-emerald-100 text-emerald-950 border-emerald-400 font-bold'
        };
      case 'DISPUTED':
        return {
          icon: <AlertTriangle className="w-3.5 h-3.5" />,
          classes: 'bg-rose-50 text-rose-800 border-rose-200'
        };
      case 'CANCELLED':
        return {
          icon: <XCircle className="w-3.5 h-3.5" />,
          classes: 'bg-slate-100 text-slate-700 border-slate-200'
        };
      default:
        return {
          icon: <Clock className="w-3.5 h-3.5" />,
          classes: 'bg-slate-100 text-slate-800 border-slate-200'
        };
    }
  };

  const config = getStatusConfig();

  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full border font-medium tracking-wide',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-xs sm:text-sm',
        config.classes
      )}
      aria-label={`Status: ${label}`}
    >
      {config.icon}
      <span>{label}</span>
    </span>
  );
};
