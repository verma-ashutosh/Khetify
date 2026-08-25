import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../state/AppContext';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { KeyRound, CheckCircle2, RotateCcw, Zap } from 'lucide-react';

interface OtpVerificationProps {
  phone: string;
  onVerifySuccess: () => void;
  onBack: () => void;
}

export const OtpVerification: React.FC<OtpVerificationProps> = ({ phone, onVerifySuccess, onBack }) => {
  const { t } = useApp();

  const [otpDigits, setOtpDigits] = useState<string[]>(['1', '2', '3', '4', '5', '6']);
  const [timerSeconds, setTimerSeconds] = useState<number>(30);
  const [loading, setLoading] = useState<boolean>(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Countdown timer for OTP resend
  useEffect(() => {
    if (timerSeconds <= 0) return;
    const interval = setInterval(() => {
      setTimerSeconds((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timerSeconds]);

  const handleDigitChange = (index: number, value: string) => {
    const char = value.replace(/\D/g, '').slice(-1);
    const updated = [...otpDigits];
    updated[index] = char;
    setOtpDigits(updated);

    if (char && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const fullOtp = otpDigits.join('');
    if (fullOtp.length !== 6) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onVerifySuccess();
    }, 500);
  };

  const isComplete = otpDigits.join('').length === 6;

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto space-y-6 animate-in fade-in duration-300">
      
      <button onClick={onBack} className="text-xs font-semibold text-[#36513D] hover:underline">
        ← Edit Phone Number
      </button>

      <div className="space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
          <KeyRound className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-extrabold text-[#273C2D]">{t('auth.otpTitle')}</h1>
        <p className="text-xs text-slate-600 leading-relaxed">
          {t('auth.otpSubtitle')} <strong className="text-slate-900 font-extrabold">{phone}</strong>
        </p>
      </div>

      <form onSubmit={handleVerify} className="space-y-4">
        <Card padding="lg" className="space-y-4 border-slate-200 shadow-soft bg-white text-center">
          
          {/* 6 Digit Inputs */}
          <div className="flex justify-center gap-2 sm:gap-3 my-2">
            {otpDigits.map((digit, idx) => (
              <input
                key={idx}
                ref={(el) => {
                  inputRefs.current[idx] = el;
                }}
                type="tel"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleDigitChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                className="w-11 h-13 sm:w-12 sm:h-14 text-xl font-extrabold text-center text-slate-900 bg-slate-50 rounded-xl border-2 border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#36513D] focus:border-[#36513D] focus:bg-white transition-all shadow-xs"
              />
            ))}
          </div>

          {/* Resend Timer / CTA */}
          <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
            {timerSeconds > 0 ? (
              <span>{t('auth.resendIn', { seconds: timerSeconds })}</span>
            ) : (
              <button
                type="button"
                onClick={() => setTimerSeconds(30)}
                className="text-[#36513D] font-bold hover:underline flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {t('auth.resendOtp')}
              </button>
            )}
          </div>
        </Card>

        {/* Portfolio Demo Notice Banner */}
        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2 text-xs text-amber-900">
          <Zap className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <span>{t('auth.demoNotice')}</span>
        </div>

        <Button
          type="submit"
          fullWidth
          size="lg"
          variant="primary"
          loading={loading}
          disabled={!isComplete}
          icon={<CheckCircle2 className="w-5 h-5" />}
        >
          {t('auth.verify')}
        </Button>
      </form>

    </div>
  );
};
