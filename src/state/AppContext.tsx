import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  UserRole,
  LanguageCode,
  Location,
  Farmer,
  Provider,
  Machine,
  Booking,
  BookingStatus,
  PriceBreakdown,
  ProviderMetrics
} from '../models/types';
import {
  INITIAL_LOCATIONS,
  INITIAL_FARMERS,
  INITIAL_PROVIDERS,
  INITIAL_MACHINES,
  INITIAL_BOOKINGS,
  INITIAL_METRICS
} from './mockData';
import { TRANSLATIONS } from '../translations';
import { transitionBooking } from '../services/stateMachine';

export interface DraftJob {
  jobType: 'PLOUGHING' | 'SOWING' | 'SPRAYING' | 'HARVESTING' | 'OTHER';
  cropType: string;
  areaAcres: number;
  date: string;
  timeSlot: 'MORNING' | 'AFTERNOON' | 'EVENING';
}

interface AppContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;

  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  userPhone: string;
  setUserPhone: (phone: string) => void;
  selectedLocation: Location;
  setSelectedLocation: (loc: Location) => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (val: boolean) => void;
  hasCompletedOnboarding: boolean;
  setHasCompletedOnboarding: (val: boolean) => void;

  currentFarmer: Farmer;
  setCurrentFarmer: (farmer: Farmer) => void;
  currentProvider: Provider;
  setCurrentProvider: (provider: Provider) => void;

  locations: Location[];
  farmers: Farmer[];
  providers: Provider[];
  machines: Machine[];
  metrics: ProviderMetrics[];
  bookings: Booking[];

  draftJob: DraftJob;
  setDraftJob: React.Dispatch<React.SetStateAction<DraftJob>>;
  selectedProvider: Provider | null;
  setSelectedProvider: (p: Provider | null) => void;

  // i18n translation helper
  t: (key: string, params?: Record<string, string | number>) => string;

  // Actions
  createBooking: (provider: Provider, priceBreakdown: PriceBreakdown) => Booking;
  updateBookingStatus: (bookingId: string, nextStatus: BookingStatus, note?: string) => void;
  cancelBooking: (bookingId: string, reason?: string) => void;
  rateBooking: (bookingId: string, rating: number, review: string) => void;
  verifyProvider: (providerId: string, level: 'basic' | 'trusted') => void;
  resetDemoData: () => void;
  logout: () => void;

  // Layout View mode & Demo controls
  isMobileSimulator: boolean;
  setIsMobileSimulator: (val: boolean) => void;
  isAutoSimulating: boolean;
  setIsAutoSimulating: (val: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'khetify_app_state_v2';
const BROADCAST_CHANNEL_NAME = 'khetify_sync_channel';

// Calculate Haversine distance in KM between two lat/lng points
function getDistanceFromLatLonInKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Radius of the earth in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole>('farmer');

  // Load saved session or defaults
  const savedState = (() => {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      console.warn('Failed to parse saved state', e);
    }
    return null;
  })();

  const [language, setLanguageState] = useState<LanguageCode>(savedState?.language || 'en');
  const [userPhone, setUserPhoneState] = useState<string>(savedState?.userPhone || '+91 98765 43210');
  const [selectedLocation, setSelectedLocationState] = useState<Location>(
    savedState?.selectedLocation || INITIAL_LOCATIONS[0]
  );
  const [isAuthenticated, setIsAuthenticatedState] = useState<boolean>(savedState?.isAuthenticated ?? false);
  const [hasCompletedOnboarding, setHasCompletedOnboardingState] = useState<boolean>(
    savedState?.hasCompletedOnboarding ?? false
  );

  const [locations] = useState<Location[]>(INITIAL_LOCATIONS);
  const [farmers] = useState<Farmer[]>(INITIAL_FARMERS);
  const [currentFarmer, setCurrentFarmer] = useState<Farmer>({
    ...INITIAL_FARMERS[0],
    phone: userPhone,
    language
  });

  const [providers, setProviders] = useState<Provider[]>(savedState?.providers || INITIAL_PROVIDERS);
  const [currentProvider, setCurrentProvider] = useState<Provider>(INITIAL_PROVIDERS[0]);
  const [machines] = useState<Machine[]>(INITIAL_MACHINES);
  const [metrics] = useState<ProviderMetrics[]>(INITIAL_METRICS);

  const [bookings, setBookings] = useState<Booking[]>(savedState?.bookings || INITIAL_BOOKINGS);

  const [draftJob, setDraftJob] = useState<DraftJob>({
    jobType: 'PLOUGHING',
    cropType: 'Paddy',
    areaAcres: 2,
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    timeSlot: 'MORNING'
  });

  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);
  const [isMobileSimulator, setIsMobileSimulator] = useState<boolean>(false);
  const [isAutoSimulating, setIsAutoSimulating] = useState<boolean>(false);

  // i18n Translation Helper
  const t = useCallback(
    (key: string, params?: Record<string, string | number>): string => {
      const dict = TRANSLATIONS[language] || TRANSLATIONS.en;
      let text = dict[key] || TRANSLATIONS.en[key] || key;
      if (params) {
        Object.entries(params).forEach(([k, v]) => {
          text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
        });
      }
      return text;
    },
    [language]
  );

  // Recalculate provider distances relative to current selected location
  const updatedProviders = providers.map((p) => {
    let distanceKm = p.distanceKm;
    if (p.lat && p.lng && selectedLocation.lat && selectedLocation.lng) {
      distanceKm = getDistanceFromLatLonInKm(selectedLocation.lat, selectedLocation.lng, p.lat, p.lng);
      if (distanceKm < 0.5) distanceKm = 1.2; // Realistic minimum farm distance
    } else if (p.locationName && !p.locationName.includes(selectedLocation.district)) {
      distanceKm = Math.round(distanceKm + 15.5);
    }
    return { ...p, distanceKm };
  });

  // Save session state to localStorage and broadcast channel
  const saveSession = useCallback(
    (overrides?: Partial<typeof savedState>) => {
      try {
        const stateToSave = {
          language,
          userPhone,
          selectedLocation,
          isAuthenticated,
          hasCompletedOnboarding,
          bookings,
          providers,
          ...overrides
        };
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(stateToSave));

        if ('BroadcastChannel' in window) {
          const bc = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
          bc.postMessage(stateToSave);
          bc.close();
        }
      } catch (err) {
        console.error('Failed to save session state', err);
      }
    },
    [language, userPhone, selectedLocation, isAuthenticated, hasCompletedOnboarding, bookings, providers]
  );

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    saveSession({ language: lang });
  };

  const setUserPhone = (phone: string) => {
    setUserPhoneState(phone);
    setCurrentFarmer((prev) => ({ ...prev, phone }));
    saveSession({ userPhone: phone });
  };

  const setSelectedLocation = (loc: Location) => {
    setSelectedLocationState(loc);
    saveSession({ selectedLocation: loc });
  };

  const setIsAuthenticated = (val: boolean) => {
    setIsAuthenticatedState(val);
    saveSession({ isAuthenticated: val });
  };

  const setHasCompletedOnboarding = (val: boolean) => {
    setHasCompletedOnboardingState(val);
    saveSession({ hasCompletedOnboarding: val });
  };

  // Listen for multi-tab sync
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === LOCAL_STORAGE_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          if (parsed.language) setLanguageState(parsed.language);
          if (parsed.userPhone) setUserPhoneState(parsed.userPhone);
          if (parsed.selectedLocation) setSelectedLocationState(parsed.selectedLocation);
          if (parsed.isAuthenticated !== undefined) setIsAuthenticatedState(parsed.isAuthenticated);
          if (parsed.hasCompletedOnboarding !== undefined) setHasCompletedOnboardingState(parsed.hasCompletedOnboarding);
          if (parsed.bookings) setBookings(parsed.bookings);
          if (parsed.providers) setProviders(parsed.providers);
        } catch (err) {
          console.error('Failed to sync storage', err);
        }
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const createBooking = (provider: Provider, priceBreakdown: PriceBreakdown): Booking => {
    const bookingId = `KHT-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date().toISOString();

    const newBooking: Booking = {
      id: bookingId,
      farmerId: currentFarmer.id,
      providerId: provider.id,
      jobType: draftJob.jobType,
      cropType: draftJob.cropType || 'Paddy',
      areaAcres: Number(draftJob.areaAcres) || 2,
      date: draftJob.date,
      timeSlot: draftJob.timeSlot,
      locationId: selectedLocation.id,
      status: 'PENDING_PROVIDER',
      estimatedTotal: priceBreakdown.estimatedTotal,
      createdAt: now,
      updatedAt: now,
      priceBreakdown,
      statusHistory: [
        {
          status: 'PENDING_PROVIDER',
          timestamp: now,
          note: `Requested by ${currentFarmer.name} for ${draftJob.areaAcres} acres of ${draftJob.jobType.toLowerCase()}`
        }
      ]
    };

    const updatedBookings = [newBooking, ...bookings];
    setBookings(updatedBookings);
    saveSession({ bookings: updatedBookings });
    return newBooking;
  };

  const updateBookingStatus = (bookingId: string, nextStatus: BookingStatus, note?: string) => {
    const updatedBookings = bookings.map((b) => {
      if (b.id === bookingId) {
        return transitionBooking(b, nextStatus, note);
      }
      return b;
    });
    setBookings(updatedBookings);
    saveSession({ bookings: updatedBookings });
  };

  const cancelBooking = (bookingId: string, reason?: string) => {
    const updatedBookings = bookings.map((b) => {
      if (b.id === bookingId) {
        const now = new Date().toISOString();
        return {
          ...b,
          status: 'CANCELLED' as BookingStatus,
          updatedAt: now,
          statusHistory: [
            ...(b.statusHistory || []),
            { status: 'CANCELLED' as BookingStatus, timestamp: now, note: reason || 'Cancelled' }
          ]
        };
      }
      return b;
    });
    setBookings(updatedBookings);
    saveSession({ bookings: updatedBookings });
  };

  const rateBooking = (bookingId: string, rating: number, review: string) => {
    const updatedBookings = bookings.map((b) => {
      if (b.id === bookingId) {
        return {
          ...b,
          rating,
          review,
          updatedAt: new Date().toISOString()
        };
      }
      return b;
    });
    setBookings(updatedBookings);
    saveSession({ bookings: updatedBookings });
  };

  const verifyProvider = (providerId: string, level: 'basic' | 'trusted') => {
    const newProviders = providers.map((p) => (p.id === providerId ? { ...p, verificationLevel: level } : p));
    setProviders(newProviders);
    saveSession({ providers: newProviders });
  };

  const logout = () => {
    setIsAuthenticatedState(false);
    setHasCompletedOnboardingState(false);
    saveSession({ isAuthenticated: false, hasCompletedOnboarding: false });
  };

  const resetDemoData = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    setBookings(INITIAL_BOOKINGS);
    setProviders(INITIAL_PROVIDERS);
    setSelectedLocationState(INITIAL_LOCATIONS[0]);
    setIsAuthenticatedState(true);
    setHasCompletedOnboardingState(true);
    saveSession({
      bookings: INITIAL_BOOKINGS,
      providers: INITIAL_PROVIDERS,
      selectedLocation: INITIAL_LOCATIONS[0],
      isAuthenticated: true,
      hasCompletedOnboarding: true
    });
  };

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        language,
        setLanguage,
        userPhone,
        setUserPhone,
        selectedLocation,
        setSelectedLocation,
        isAuthenticated,
        setIsAuthenticated,
        hasCompletedOnboarding,
        setHasCompletedOnboarding,
        currentFarmer,
        setCurrentFarmer,
        currentProvider,
        setCurrentProvider,
        locations,
        farmers,
        providers: updatedProviders,
        machines,
        metrics,
        bookings,
        draftJob,
        setDraftJob,
        selectedProvider,
        setSelectedProvider,
        t,
        createBooking,
        updateBookingStatus,
        cancelBooking,
        rateBooking,
        verifyProvider,
        resetDemoData,
        logout,
        isMobileSimulator,
        setIsMobileSimulator,
        isAutoSimulating,
        setIsAutoSimulating
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
