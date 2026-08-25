import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { canTransition, transitionBooking } from '../services/stateMachine';
import { Booking } from '../models/types';

describe('Booking State Machine Unit Tests', () => {
  const initialBooking: Booking = {
    id: 'TEST-101',
    farmerId: 'farmer-1',
    providerId: 'provider-1',
    jobType: 'PLOUGHING',
    cropType: 'Paddy',
    areaAcres: 2,
    date: '2026-08-26',
    timeSlot: 'MORNING',
    locationId: 'loc-1',
    status: 'PENDING_PROVIDER',
    estimatedTotal: 1800,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  it('validates hero progression sequence: PENDING_PROVIDER -> ACCEPTED -> ON_THE_WAY -> ARRIVED -> JOB_STARTED -> JOB_COMPLETED -> FARMER_CONFIRMED', () => {
    let b = transitionBooking(initialBooking, 'ACCEPTED');
    assert.equal(b.status, 'ACCEPTED');

    b = transitionBooking(b, 'ON_THE_WAY');
    assert.equal(b.status, 'ON_THE_WAY');

    b = transitionBooking(b, 'ARRIVED');
    assert.equal(b.status, 'ARRIVED');

    b = transitionBooking(b, 'JOB_STARTED');
    assert.equal(b.status, 'JOB_STARTED');

    b = transitionBooking(b, 'JOB_COMPLETED');
    assert.equal(b.status, 'JOB_COMPLETED');

    b = transitionBooking(b, 'FARMER_CONFIRMED');
    assert.equal(b.status, 'FARMER_CONFIRMED');
    assert.equal(b.confirmedTotal, 1800);
  });

  it('rejects invalid state transitions', () => {
    assert.equal(canTransition('PENDING_PROVIDER', 'JOB_COMPLETED'), false);
    assert.throws(() => transitionBooking(initialBooking, 'JOB_COMPLETED'));
    assert.equal(canTransition('REQUESTED', 'ARRIVED'), false);
  });

  it('allows cancellation from acceptable states', () => {
    assert.equal(canTransition('PENDING_PROVIDER', 'CANCELLED'), true);
    assert.equal(canTransition('ACCEPTED', 'CANCELLED'), true);

    const cancelled = transitionBooking(initialBooking, 'CANCELLED', 'Test cancellation');
    assert.equal(cancelled.status, 'CANCELLED');
  });
});
