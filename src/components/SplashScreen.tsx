import React, { useEffect, useState } from 'react';
import { LogoMark } from './brand/LogoMark';

export interface SplashScreenProps {
  onFinish: () => void;
  durationMs?: number; // default 1800ms (1.8 seconds)
}

export const SplashScreen: React.FC<SplashScreenProps> = ({
  onFinish,
  durationMs = 1800
}) => {
  const [animStage, setAnimStage] = useState<number>(0);

  useEffect(() => {
    // Stage 1: Logo Mark (300ms)
    const timer1 = setTimeout(() => setAnimStage(1), 300);
    // Stage 2: Wordmark (700ms)
    const timer2 = setTimeout(() => setAnimStage(2), 700);
    // Stage 3: Tagline (1000ms)
    const timer3 = setTimeout(() => setAnimStage(3), 1000);
    // Stage 4: Finish transition (1800ms)
    const timerFinish = setTimeout(() => {
      setAnimStage(4);
      setTimeout(onFinish, 250);
    }, durationMs);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timerFinish);
    };
  }, [durationMs, onFinish]);

  return (
    <div
      className={`fixed inset-0 z-50 bg-[#273C2D] text-white flex flex-col items-center justify-between p-8 transition-opacity duration-300 ${
        animStage === 4 ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Background Decorative Field Row Patterns */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-10"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M-100 200 C 300 100, 600 400, 1100 200" stroke="#F2A33C" strokeWidth="2" fill="none" />
        <path d="M-100 350 C 300 250, 600 550, 1100 350" stroke="#FFFFFF" strokeWidth="2" fill="none" />
        <path d="M-100 500 C 300 400, 600 700, 1100 500" stroke="#F2A33C" strokeWidth="2" fill="none" />
      </svg>

      <div />

      {/* Center Brand Identity */}
      <div className="flex flex-col items-center text-center space-y-4 z-10">
        
        {/* Logo Mark Entrance */}
        <div
          className={`transform transition-all duration-500 ease-out ${
            animStage >= 1
              ? 'opacity-100 scale-100 translate-y-0'
              : 'opacity-0 scale-75 translate-y-4'
          }`}
        >
          <LogoMark size={100} variant="full-color" className="shadow-2xl rounded-3xl" />
        </div>

        {/* Wordmark Entrance */}
        <div
          className={`transform transition-all duration-500 ease-out ${
            animStage >= 2
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-3'
          }`}
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-sans text-white">
            Khetify
          </h1>
        </div>

        {/* Tagline Entrance */}
        <div
          className={`transform transition-all duration-500 ease-out ${
            animStage >= 3
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-2'
          }`}
        >
          <p className="text-base sm:text-lg font-bold text-[#F2A33C] tracking-wide">
            Get the farm work done.
          </p>
        </div>

      </div>

      {/* Bottom Footer Subtext */}
      <div
        className={`text-center transition-opacity duration-500 text-xs text-emerald-200/70 font-medium z-10 ${
          animStage >= 3 ? 'opacity-100' : 'opacity-0'
        }`}
      >
        Making farm services easier • India
      </div>
    </div>
  );
};
