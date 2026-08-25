import { PriceBreakdown } from '../models/types';

export function calculateBookingPrice(areaAcres: number, baseRatePerAcre: number): PriceBreakdown {
  const validAcres = Math.max(0.1, Number(areaAcres) || 1);
  const rate = Math.max(100, Number(baseRatePerAcre) || 800);

  const baseAmount = Math.round(validAcres * rate);
  const operatorCharge = 100;
  const transportFee = validAcres >= 5 ? 0 : 50;
  const platformFee = 0; // Free pilot for small & marginal farmers in Odisha

  const estimatedTotal = baseAmount + operatorCharge + transportFee + platformFee;

  return {
    baseRatePerAcre: rate,
    baseAmount,
    operatorCharge,
    transportFee,
    platformFee,
    estimatedTotal
  };
}
