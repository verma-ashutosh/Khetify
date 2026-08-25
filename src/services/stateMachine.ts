import { BookingStatus, Booking } from '../models/types';

export const VALID_TRANSITIONS: Record<BookingStatus, BookingStatus[]> = {
  REQUESTED: ['PENDING_PROVIDER', 'ACCEPTED', 'CANCELLED'],
  PENDING_PROVIDER: ['ACCEPTED', 'CANCELLED'],
  ACCEPTED: ['ON_THE_WAY', 'CANCELLED'],
  ON_THE_WAY: ['ARRIVED', 'CANCELLED'],
  ARRIVED: ['JOB_STARTED', 'CANCELLED'],
  JOB_STARTED: ['JOB_COMPLETED'],
  JOB_COMPLETED: ['FARMER_CONFIRMED', 'DISPUTED'],
  FARMER_CONFIRMED: [],
  DISPUTED: ['FARMER_CONFIRMED', 'CANCELLED'],
  CANCELLED: []
};

export function canTransition(currentStatus: BookingStatus, nextStatus: BookingStatus): boolean {
  const allowed = VALID_TRANSITIONS[currentStatus] || [];
  return allowed.includes(nextStatus);
}

export function transitionBooking(
  booking: Booking,
  nextStatus: BookingStatus,
  note?: string
): Booking {
  if (!canTransition(booking.status, nextStatus)) {
    throw new Error(
      `Invalid booking state transition from "${booking.status}" to "${nextStatus}". Allowed transitions are: ${
        VALID_TRANSITIONS[booking.status]?.join(', ') || 'None'
      }`
    );
  }

  const now = new Date().toISOString();
  const updatedHistory = [
    ...(booking.statusHistory || []),
    { status: nextStatus, timestamp: now, note }
  ];

  return {
    ...booking,
    status: nextStatus,
    updatedAt: now,
    confirmedTotal: nextStatus === 'FARMER_CONFIRMED' ? booking.estimatedTotal : booking.confirmedTotal,
    statusHistory: updatedHistory
  };
}

export function getStatusStepIndex(status: BookingStatus): number {
  const sequence: BookingStatus[] = [
    'REQUESTED',
    'ACCEPTED',
    'ON_THE_WAY',
    'ARRIVED',
    'JOB_STARTED',
    'JOB_COMPLETED',
    'FARMER_CONFIRMED'
  ];
  const idx = sequence.indexOf(status);
  return idx >= 0 ? idx : 0;
}

export function getStatusLabel(status: BookingStatus): string {
  switch (status) {
    case 'REQUESTED':
      return 'Booking Requested';
    case 'PENDING_PROVIDER':
      return 'Waiting for Provider Accept';
    case 'ACCEPTED':
      return 'Provider Accepted';
    case 'ON_THE_WAY':
      return 'Provider On The Way';
    case 'ARRIVED':
      return 'Provider Arrived at Farm';
    case 'JOB_STARTED':
      return 'Work Started';
    case 'JOB_COMPLETED':
      return 'Work Completed';
    case 'FARMER_CONFIRMED':
      return 'Confirmed & Paid';
    case 'DISPUTED':
      return 'Dispute Open';
    case 'CANCELLED':
      return 'Cancelled';
    default:
      return status;
  }
}
