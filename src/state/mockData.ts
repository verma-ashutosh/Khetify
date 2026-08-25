import { Location, Farmer, Machine, Provider, ProviderMetrics, Booking, ReviewQuote } from '../models/types';

export const INITIAL_LOCATIONS: Location[] = [
  {
    id: 'loc-0',
    name: 'Rajgangpur, Sundargarh, Odisha',
    village: 'Rajgangpur',
    district: 'Sundargarh',
    state: 'Odisha',
    pincode: '770017',
    lat: 22.1923,
    lng: 84.5772
  },
  {
    id: 'loc-1',
    name: 'Niali, Cuttack, Odisha',
    village: 'Niali',
    district: 'Cuttack',
    state: 'Odisha',
    pincode: '754004',
    lat: 20.1423,
    lng: 85.9521
  },
  {
    id: 'loc-2',
    name: 'Jatni, Khordha, Odisha',
    village: 'Jatni',
    district: 'Khordha',
    state: 'Odisha',
    pincode: '752050',
    lat: 20.1600,
    lng: 85.7000
  },
  {
    id: 'loc-3',
    name: 'Pipili, Puri, Odisha',
    village: 'Pipili',
    district: 'Puri',
    state: 'Odisha',
    pincode: '752104',
    lat: 20.1167,
    lng: 85.8333
  },
  {
    id: 'loc-4',
    name: 'Rourkela, Sundargarh, Odisha',
    village: 'Rourkela',
    district: 'Sundargarh',
    state: 'Odisha',
    pincode: '769001',
    lat: 22.2604,
    lng: 84.8536
  },
  {
    id: 'loc-5',
    name: 'Aska, Ganjam, Odisha',
    village: 'Aska',
    district: 'Ganjam',
    state: 'Odisha',
    pincode: '761110',
    lat: 19.6083,
    lng: 84.6547
  }
];

export const INITIAL_FARMERS: Farmer[] = [
  {
    id: 'farmer-1',
    name: 'Ramesh Kumar',
    phone: '+91 98765 43210',
    locationId: 'loc-0',
    language: 'or',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'farmer-2',
    name: 'Rabindra Mohanty',
    phone: '+91 91234 56789',
    locationId: 'loc-2',
    language: 'hi',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
  }
];

export const INITIAL_MACHINES: Machine[] = [
  {
    id: 'm-1',
    type: 'tractor',
    name: '45 HP Mahindra Tractor + 6-ft Rotavator',
    hp: 45,
    available: true,
    ownerId: 'provider-1'
  },
  {
    id: 'm-2',
    type: 'harvester',
    name: 'Kubota DC-68G Paddy Combine Harvester',
    hp: 68,
    available: true,
    ownerId: 'provider-1'
  },
  {
    id: 'm-3',
    type: 'tractor',
    name: 'Sonalika DI 50 RX + Automatic Seed Drill',
    hp: 50,
    available: true,
    ownerId: 'provider-2'
  },
  {
    id: 'm-4',
    type: 'sprayer',
    name: '16L Battery Operated High-Pressure Field Sprayer',
    hp: 5,
    available: true,
    ownerId: 'provider-3'
  },
  {
    id: 'm-5',
    type: 'tractor',
    name: 'Swaraj 744 FE + Cultivator & Disc Plough',
    hp: 48,
    available: true,
    ownerId: 'provider-4'
  }
];

export const INITIAL_METRICS: ProviderMetrics[] = [
  {
    id: 'met-1',
    providerId: 'provider-1',
    jobsCompleted: 42,
    onTimePercentage: 96,
    cancellationRate: 1,
    averageRating: 4.8,
    repeatCustomerPercentage: 65
  },
  {
    id: 'met-2',
    providerId: 'provider-2',
    jobsCompleted: 28,
    onTimePercentage: 91,
    cancellationRate: 3,
    averageRating: 4.6,
    repeatCustomerPercentage: 52
  },
  {
    id: 'met-3',
    providerId: 'provider-3',
    jobsCompleted: 35,
    onTimePercentage: 94,
    cancellationRate: 2,
    averageRating: 4.7,
    repeatCustomerPercentage: 58
  },
  {
    id: 'met-4',
    providerId: 'provider-4',
    jobsCompleted: 50,
    onTimePercentage: 97,
    cancellationRate: 1,
    averageRating: 4.9,
    repeatCustomerPercentage: 70
  }
];

export const INITIAL_PROVIDERS: Provider[] = [
  {
    id: 'provider-1',
    name: 'Mahesh Tractor Services',
    phone: '+91 98532 10987',
    locationId: 'loc-0',
    locationName: 'Rajgangpur, Odisha',
    machines: ['m-1', 'm-2'],
    languages: ['Odia', 'Hindi'],
    verificationLevel: 'trusted',
    metricsId: 'met-1',
    ratePerAcre: 850,
    estimatedArrival: 'Can start between 7-9 AM',
    distanceKm: 2.8,
    lat: 22.2050,
    lng: 84.5900,
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'provider-2',
    name: 'Biswajit Machinery Point',
    phone: '+91 97761 45678',
    locationId: 'loc-0',
    locationName: 'Sundargarh, Odisha',
    machines: ['m-3'],
    languages: ['Odia', 'Bengali'],
    verificationLevel: 'trusted',
    metricsId: 'met-2',
    ratePerAcre: 900,
    estimatedArrival: 'Can start around 9:30 AM',
    distanceKm: 5.4,
    lat: 22.2300,
    lng: 84.6200,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'provider-3',
    name: 'Rajesh Agritech & Drone Sprayer',
    phone: '+91 94380 98765',
    locationId: 'loc-4',
    locationName: 'Rourkela, Odisha',
    machines: ['m-4'],
    languages: ['Odia', 'Hindi', 'English'],
    verificationLevel: 'trusted',
    metricsId: 'met-3',
    ratePerAcre: 600,
    estimatedArrival: 'Can start between 6:30-8 AM',
    distanceKm: 8.1,
    lat: 22.2500,
    lng: 84.8400,
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'provider-4',
    name: 'Subash Pradhan Heavy Implements',
    phone: '+91 99374 55443',
    locationId: 'loc-1',
    locationName: 'Niali, Cuttack, Odisha',
    machines: ['m-5'],
    languages: ['Odia'],
    verificationLevel: 'trusted',
    metricsId: 'met-4',
    ratePerAcre: 820,
    estimatedArrival: 'Available immediately',
    distanceKm: 12.4,
    lat: 20.1500,
    lng: 85.9600,
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80'
  }
];

export const INITIAL_REVIEWS: Record<string, ReviewQuote[]> = {
  'provider-1': [
    {
      id: 'rev-1',
      farmerName: 'Ramesh Kumar',
      locationName: 'Rajgangpur, Sundargarh',
      rating: 5,
      comment: 'Mahesh arrived right at 7 AM. Very clean rotavator job on my 2 acre paddy field.',
      date: '2026-08-15'
    }
  ]
};

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'KHT-8821',
    farmerId: 'farmer-1',
    providerId: 'provider-1',
    jobType: 'PLOUGHING',
    cropType: 'Paddy',
    areaAcres: 2,
    date: '2026-08-20',
    timeSlot: 'MORNING',
    locationId: 'loc-0',
    status: 'FARMER_CONFIRMED',
    estimatedTotal: 1850,
    confirmedTotal: 1850,
    createdAt: '2026-08-19T16:30:00.000Z',
    updatedAt: '2026-08-20T11:15:00.000Z',
    rating: 5,
    review: 'Excellent timely rotavator service for paddy seedbed preparation.',
    priceBreakdown: {
      baseRatePerAcre: 850,
      baseAmount: 1700,
      operatorCharge: 100,
      transportFee: 50,
      platformFee: 0,
      estimatedTotal: 1850
    },
    statusHistory: [
      { status: 'REQUESTED', timestamp: '2026-08-19T16:30:00.000Z', note: 'Booking created by Ramesh Kumar' },
      { status: 'ACCEPTED', timestamp: '2026-08-19T16:45:00.000Z', note: 'Accepted by Mahesh Tractor Services' },
      { status: 'ON_THE_WAY', timestamp: '2026-08-20T06:30:00.000Z', note: 'Provider departed with Mahindra Tractor' },
      { status: 'ARRIVED', timestamp: '2026-08-20T06:55:00.000Z', note: 'Provider reached field location in Rajgangpur' },
      { status: 'JOB_STARTED', timestamp: '2026-08-20T07:10:00.000Z', note: 'Ploughing work commenced' },
      { status: 'JOB_COMPLETED', timestamp: '2026-08-20T10:45:00.000Z', note: '2 acres rotavator ploughing finished' },
      { status: 'FARMER_CONFIRMED', timestamp: '2026-08-20T11:15:00.000Z', note: 'Farmer verified completion & paid cash' }
    ]
  }
];
