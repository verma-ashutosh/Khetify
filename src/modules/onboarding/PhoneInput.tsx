import React, { useState } from 'react';
import { useApp } from '../../state/AppContext';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Phone, ArrowRight, ShieldCheck } from 'lucide-react';

interface PhoneInputProps {
  onContinue: (phone: string) => void;
  onBack: () => void;
}

export const PhoneInput: React.FC<PhoneInputProps> = ({ onContinue, onBack }) => {
  const { userPhone, setUserPhone, t } = useApp();
  
  // Extract raw 10 digits
  const defaultDigits = userPhone.replace(/\D/g, '').slice(-10) || '9876543210';
  const [mobileNumber, setMobileNumber] = useState<string>(defaultDigits);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 10);
    setMobileNumber(val);
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mobileNumber.length !== 10) {
      setErrorMsg(t('auth.invalidPhone'));
      return;
    }

    // Format formatted phone string +91 XXXXX XXXXX
    const formatted = `+91 ${mobileNumber.slice(0, 5)} ${mobileNumber.slice(5)}`;
    setUserPhone(formatted);
    onContinue(formatted);
  };

  const isValid = mobileNumber.length === 10;

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto space-y-6 animate-in fade-in duration-300">
      
      <button onClick={onBack} className="text-xs font-semibold text-[#36513D] hover:underline">
        ← {t('location.changeBtn')}
      </button>

      <div className="space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-[#EBF2EC] text-[#36513D] flex items-center justify-center">
          <Phone className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-extrabold text-[#273C2D]">{t('auth.phoneTitle')}</h1>
        <p className="text-xs text-slate-600 leading-relaxed">{t('auth.phoneSubtitle')}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Card padding="md" className="space-y-3 border-slate-200 shadow-soft bg-white">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
            Mobile Number
          </label>

          <div className="flex items-center gap-2">
            {/* Country Selector Box */}
            <div className="flex items-center gap-1.5 px-3.5 py-3 rounded-xl bg-slate-100 border border-slate-300 font-bold text-slate-800 text-sm shrink-0">
              <span className="text-base">🇮🇳</span>
              <span>+91</span>
            </div>

            {/* 10-Digit Input */}
            <input
              type="tel"
              inputMode="numeric"
              maxLength={10}
              value={mobileNumber}
              onChange={handleInputChange}
              placeholder="98765 43210"
              autoFocus
              className="w-full px-4 py-3 text-lg font-extrabold text-slate-900 bg-slate-50 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#36513D] focus:bg-white tracking-widest"
            />
          </div>

          {errorMsg && <p className="text-xs font-bold text-rose-600">{errorMsg}</p>}

          <div className="flex items-center gap-2 pt-2 text-[11px] text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Secure 100% India-first authentication. No password needed.</span>
          </div>
        </Card>

        <Button
          type="submit"
          fullWidth
          size="lg"
          variant="primary"
          disabled={!isValid}
          icon={<ArrowRight className="w-5 h-5" />}
        >
          {t('welcome.continue')}
        </Button>
      </form>

    </div>
  );
};
