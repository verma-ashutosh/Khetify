import React, { useState } from 'react';
import { useApp } from '../../state/AppContext';
import { Location } from '../../models/types';
import { WelcomeLanguage } from './WelcomeLanguage';
import { PhoneInput } from './PhoneInput';
import { OtpVerification } from './OtpVerification';
import { LocationOnboarding } from './LocationOnboarding';
import { LocationConfirm } from './LocationConfirm';

export type OnboardingStep = 'welcome' | 'phone' | 'otp' | 'location' | 'confirm-location';

export const OnboardingFlow: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const {
    setSelectedLocation,
    setIsAuthenticated,
    setHasCompletedOnboarding,
    userPhone,
    setUserPhone,
    selectedLocation
  } = useApp();

  const [step, setStep] = useState<OnboardingStep>('welcome');
  const [pendingLocation, setPendingLocation] = useState<Location>(selectedLocation);

  const handleFinishOnboarding = () => {
    setIsAuthenticated(true);
    setHasCompletedOnboarding(true);
    onComplete();
  };

  const handleQuickDemoBypass = () => {
    setUserPhone('+91 98765 43210');
    setIsAuthenticated(true);
    setHasCompletedOnboarding(true);
    onComplete();
  };

  return (
    <div className="min-h-[80vh] flex flex-col justify-center">
      {step === 'welcome' && (
        <WelcomeLanguage
          onContinue={() => setStep('phone')}
          onQuickDemo={handleQuickDemoBypass}
        />
      )}

      {step === 'phone' && (
        <PhoneInput
          onContinue={(phone) => {
            setUserPhone(phone);
            setStep('otp');
          }}
          onBack={() => setStep('welcome')}
        />
      )}

      {step === 'otp' && (
        <OtpVerification
          phone={userPhone}
          onVerifySuccess={() => setStep('location')}
          onBack={() => setStep('phone')}
        />
      )}

      {step === 'location' && (
        <LocationOnboarding
          onSelectLocation={(loc) => {
            setPendingLocation(loc);
            setStep('confirm-location');
          }}
          onBack={() => setStep('otp')}
        />
      )}

      {step === 'confirm-location' && (
        <LocationConfirm
          location={pendingLocation}
          onConfirm={() => {
            setSelectedLocation(pendingLocation);
            handleFinishOnboarding();
          }}
          onChangeLocation={() => setStep('location')}
        />
      )}
    </div>
  );
};
