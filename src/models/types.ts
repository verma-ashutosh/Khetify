export type UserRole = 'farmer' | 'provider' | 'admin';

export type LanguageCode = 'en' | 'hi' | 'or' | 'pa' | 'kn' | 'ta' | 'te';

export interface LanguageOption {
  code: LanguageCode;
  name: string;        // Native name e.g. "ଓଡ଼ିଆ"
  englishName: string; // e.g. "Odia"
  flag: string;
}

export interface Location {
  id: string;
  name: string;        // Display label e.g., "Rajgangpur, Sundargarh, Odisha"
  village?: string;    // e.g. "Rajgangpur"
  district: string;    // e.g. "Sundargarh"
  state: string;       // e.g. "Odisha"
  pincode: string;     // e.g. "770017"
  lat?: number;        // e.g. 22.1923
  lng?: number;        // e.g. 84.5772
}

export interface Farmer {
  id: string;
  name: string;
  phone: string;
  locationId: string;
  language?: LanguageCode;
  avatar?: string;
}

export interface Machine {
  id: string;
  type: 'tractor' | 'harvester' | 'sprayer' | 'other';
  name: string;           // e.g., "45 HP Mahindra Tractor + 6-ft Rotavator"
  hp?: number;
  available: boolean;
  ownerId?: string;       // Provider ID
}

export interface Provider {
  id: string;
  name: string;
  phone: string;
  locationId: string;
  locationName?: string;
  machines: string[];     // machine IDs
  languages: string[];    // e.g., ['Odia', 'Hindi']
  verificationLevel: 'basic' | 'trusted';
  metricsId: string;
  ratePerAcre: number;    // base per acre rate in INR
  estimatedArrival: string; // e.g. "Can start between 7-9 AM"
  distanceKm: number;     // calculated or base distance
  lat?: number;
  lng?: number;
  avatar?: string;
}

export type BookingStatus =
  | 'REQUESTED'
  | 'PENDING_PROVIDER'
  | 'ACCEPTED'
  | 'ON_THE_WAY'
  | 'ARRIVED'
  | 'JOB_STARTED'
  | 'JOB_COMPLETED'
  | 'FARMER_CONFIRMED'
  | 'DISPUTED'
  | 'CANCELLED';

export interface PriceBreakdown {
  baseRatePerAcre: number;
  baseAmount: number;     // areaAcres * baseRatePerAcre
  operatorCharge: number;
  transportFee: number;
  platformFee: number;
  estimatedTotal: number;
}

export interface Booking {
  id: string;
  farmerId: string;
  providerId: string;
  jobType: 'PLOUGHING' | 'SOWING' | 'SPRAYING' | 'HARVESTING' | 'OTHER';
  cropType: string;       // e.g., 'Paddy'
  areaAcres: number;
  date: string;           // YYYY-MM-DD or readable string
  timeSlot: 'MORNING' | 'AFTERNOON' | 'EVENING';
  locationId: string;
  status: BookingStatus;
  estimatedTotal: number; // in INR
  confirmedTotal?: number;
  createdAt: string;
  updatedAt: string;
  priceBreakdown?: PriceBreakdown;
  rating?: number;
  review?: string;
  disputeReason?: string;
  statusHistory?: { status: BookingStatus; timestamp: string; note?: string }[];
}

export interface ProviderMetrics {
  id: string;
  providerId: string;
  jobsCompleted: number;
  onTimePercentage: number;
  cancellationRate: number;
  averageRating: number;
  repeatCustomerPercentage: number;
}

export interface ReviewQuote {
  id: string;
  farmerName: string;
  locationName: string;
  rating: number;
  comment: string;
  date: string;
}
