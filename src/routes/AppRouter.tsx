import React, { useState, useEffect } from 'react';
import { useApp } from '../state/AppContext';
import { Provider, Booking } from '../models/types';

import { OnboardingFlow } from '../modules/onboarding/OnboardingFlow';
import { Splash } from '../modules/Splash';
import { FarmerEntry } from '../modules/farmer/FarmerEntry';
import { FarmerHome } from '../modules/farmer/FarmerHome';
import { JobDetails } from '../modules/farmer/JobDetails';
import { ProviderList } from '../modules/farmer/ProviderList';
import { ProviderProfile } from '../modules/farmer/ProviderProfile';
import { BookingConfirm } from '../modules/farmer/BookingConfirm';
import { BookingSuccess } from '../modules/farmer/BookingSuccess';
import { BookingTracking } from '../modules/farmer/BookingTracking';
import { PastBookings } from '../modules/farmer/PastBookings';
import { FarmerProfile } from '../modules/farmer/FarmerProfile';

import { ProviderLogin } from '../modules/provider/ProviderLogin';
import { ProviderDashboard } from '../modules/provider/ProviderDashboard';
import { ProviderRequestDetail } from '../modules/provider/ProviderRequestDetail';
import { ProviderJobDetail } from '../modules/provider/ProviderJobDetail';
import { ProviderEarnings } from '../modules/provider/ProviderEarnings';

import { AdminLogin } from '../modules/admin/AdminLogin';
import { AdminDashboard } from '../modules/admin/AdminDashboard';
import { AdminBookingDetail } from '../modules/admin/AdminBookingDetail';
import { AdminProviders } from '../modules/admin/AdminProviders';
import { AdminEquipment } from '../modules/admin/AdminEquipment';
import { AdminDisputes } from '../modules/admin/AdminDisputes';

export interface AppRouterProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const AppRouter: React.FC<AppRouterProps> = ({ currentPath, onNavigate }) => {
  const {
    role,
    setRole,
    isAuthenticated,
    hasCompletedOnboarding,
    selectedProvider,
    setSelectedProvider,
    providers
  } = useApp();

  const [selectedRequest, setSelectedRequest] = useState<Booking | null>(null);
  const [selectedJob, setSelectedJob] = useState<Booking | null>(null);
  const [selectedAdminBooking, setSelectedAdminBooking] = useState<Booking | null>(null);
  const [farmerSubStep, setFarmerSubStep] = useState<
    'home' | 'job-details' | 'provider-list' | 'provider-profile' | 'confirm' | 'success' | 'entry'
  >('home');

  // Sync role with route
  useEffect(() => {
    if (currentPath.startsWith('/farmer')) {
      setRole('farmer');
    } else if (currentPath.startsWith('/provider')) {
      setRole('provider');
    } else if (currentPath.startsWith('/admin')) {
      setRole('admin');
    }
  }, [currentPath, setRole]);

  // Root route: If first time user, launch OnboardingFlow
  if (currentPath === '/') {
    if (!isAuthenticated || !hasCompletedOnboarding) {
      return <OnboardingFlow onComplete={() => onNavigate('/farmer')} />;
    }
    return <Splash onNavigate={onNavigate} />;
  }

  // --- Farmer Flow Routes ---
  if (currentPath.startsWith('/farmer')) {
    // If not onboarded yet, show onboarding first
    if (!isAuthenticated || !hasCompletedOnboarding) {
      return <OnboardingFlow onComplete={() => onNavigate('/farmer')} />;
    }

    if (currentPath === '/farmer/profile') {
      return <FarmerProfile onNavigate={onNavigate} />;
    }

    if (currentPath === '/farmer/tracking') {
      return <BookingTracking onNavigateToHistory={() => onNavigate('/farmer/past-bookings')} />;
    }

    if (currentPath === '/farmer/past-bookings') {
      return (
        <PastBookings
          onBookAgain={() => {
            setFarmerSubStep('provider-list');
            onNavigate('/farmer');
          }}
        />
      );
    }

    // Farmer multi-step booking flow
    switch (farmerSubStep) {
      case 'home':
        return (
          <FarmerHome
            onSelectJob={() => setFarmerSubStep('job-details')}
          />
        );

      case 'job-details':
        return (
          <JobDetails
            onFindServices={() => setFarmerSubStep('provider-list')}
          />
        );

      case 'provider-list':
        return (
          <ProviderList
            onSelectProvider={(p: Provider) => {
              setSelectedProvider(p);
              setFarmerSubStep('provider-profile');
            }}
            onBookNow={(p: Provider) => {
              setSelectedProvider(p);
              setFarmerSubStep('confirm');
            }}
          />
        );

      case 'provider-profile':
        return (
          <ProviderProfile
            provider={selectedProvider || providers[0]}
            onBookThisProvider={() => setFarmerSubStep('confirm')}
            onBack={() => setFarmerSubStep('provider-list')}
          />
        );

      case 'confirm':
        return (
          <BookingConfirm
            provider={selectedProvider || providers[0]}
            onConfirmSuccess={() => setFarmerSubStep('success')}
            onBack={() => setFarmerSubStep('provider-profile')}
          />
        );

      case 'success':
        return (
          <BookingSuccess
            onTrackJob={() => onNavigate('/farmer/tracking')}
          />
        );

      case 'entry':
        return <FarmerEntry onNext={() => setFarmerSubStep('home')} />;

      default:
        return <FarmerHome onSelectJob={() => setFarmerSubStep('job-details')} />;
    }
  }

  // --- Provider Flow Routes ---
  if (currentPath.startsWith('/provider')) {
    if (currentPath === '/provider/login') {
      return <ProviderLogin onLoginSuccess={() => onNavigate('/provider')} />;
    }

    if (currentPath === '/provider/earnings') {
      return <ProviderEarnings />;
    }

    if (currentPath === '/provider/request-detail' && selectedRequest) {
      return (
        <ProviderRequestDetail
          booking={selectedRequest}
          onAcceptSuccess={() => onNavigate('/provider')}
          onBack={() => onNavigate('/provider')}
        />
      );
    }

    if (currentPath === '/provider/job-detail' && selectedJob) {
      return (
        <ProviderJobDetail
          booking={selectedJob}
          onBack={() => onNavigate('/provider')}
        />
      );
    }

    return (
      <ProviderDashboard
        onSelectRequest={(b) => {
          setSelectedRequest(b);
          onNavigate('/provider/request-detail');
        }}
        onSelectJob={(b) => {
          setSelectedJob(b);
          onNavigate('/provider/job-detail');
        }}
        onViewEarnings={() => onNavigate('/provider/earnings')}
      />
    );
  }

  // --- Admin Flow Routes ---
  if (currentPath.startsWith('/admin')) {
    if (currentPath === '/admin/login') {
      return <AdminLogin onLoginSuccess={() => onNavigate('/admin')} />;
    }

    if (currentPath === '/admin/providers') {
      return <AdminProviders onBack={() => onNavigate('/admin')} />;
    }

    if (currentPath === '/admin/equipment') {
      return <AdminEquipment onBack={() => onNavigate('/admin')} />;
    }

    if (currentPath === '/admin/disputes') {
      return <AdminDisputes onBack={() => onNavigate('/admin')} />;
    }

    if (currentPath === '/admin/booking-detail' && selectedAdminBooking) {
      return (
        <AdminBookingDetail
          booking={selectedAdminBooking}
          onBack={() => onNavigate('/admin')}
        />
      );
    }

    return (
      <AdminDashboard
        onSelectBooking={(b) => {
          setSelectedAdminBooking(b);
          onNavigate('/admin/booking-detail');
        }}
        onNavigateToProviders={() => onNavigate('/admin/providers')}
        onNavigateToEquipment={() => onNavigate('/admin/equipment')}
        onNavigateToDisputes={() => onNavigate('/admin/disputes')}
      />
    );
  }

  return <OnboardingFlow onComplete={() => onNavigate('/farmer')} />;
};
