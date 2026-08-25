import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { calculateBookingPrice } from '../services/pricingService';

describe('Pricing Helper Unit Tests', () => {
  it('calculates total price correctly for 2 acres at ₹850 per acre', () => {
    const breakdown = calculateBookingPrice(2, 850);
    // Base amount: 2 * 850 = 1700
    // Operator charge: 100
    // Transport fee (<5 acres): 50
    // Platform fee: 0
    // Total = 1700 + 100 + 50 + 0 = 1850
    assert.equal(breakdown.baseAmount, 1700);
    assert.equal(breakdown.operatorCharge, 100);
    assert.equal(breakdown.transportFee, 50);
    assert.equal(breakdown.platformFee, 0);
    assert.equal(breakdown.estimatedTotal, 1850);
  });

  it('waives transport fee for large farm areas (>= 5 acres)', () => {
    const breakdown = calculateBookingPrice(5, 800);
    assert.equal(breakdown.transportFee, 0);
    assert.equal(breakdown.estimatedTotal, 4100);
  });
});
