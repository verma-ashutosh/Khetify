import React from 'react';
import { useApp } from '../../state/AppContext';
import { SUPPORTED_LANGUAGES } from '../../translations';
import { LanguageCode } from '../../models/types';
import { Sprout, Check, ArrowRight } from 'lucide-react';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';

interface WelcomeLanguageProps {
  onContinue: () => void;
  onQuickDemo: () => void;
}

export const WelcomeLanguage: React.FC<WelcomeLanguageProps> = ({ onContinue, onQuickDemo }) => {
  const { language, setLanguage, t } = useApp();

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto space-y-6 animate-in fade-in duration-300">
      
      {/* Brand Welcome Banner */}
      <div className="text-center space-y-3 pt-2">
        <div className="w-20 h-20 rounded-3xl bg-[#36513D] text-[#F2A33C] flex items-center justify-center mx-auto shadow-xl">
          <Sprout className="w-12 h-12 stroke-[2.5]" />
        </div>
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold text-[#273C2D] tracking-tight">{t('welcome.title')}</h1>
          <p className="text-base font-bold text-[#36513D]">{t('welcome.tagline')}</p>
        </div>
        <p className="text-xs text-slate-600 max-w-xs mx-auto leading-relaxed">
          {t('welcome.subtitle')}
        </p>
      </div>

      {/* Language Selector Grid */}
      <Card padding="md" className="space-y-4 border-slate-200 shadow-soft bg-white">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <h2 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
            <span>{t('welcome.chooseLanguage')}</span>
          </h2>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-900">
            7 Languages
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {SUPPORTED_LANGUAGES.map((lang) => {
            const isSelected = language === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => setLanguage(lang.code as LanguageCode)}
                className={`p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between touch-target ${
                  isSelected
                    ? 'border-[#36513D] bg-[#EBF2EC] shadow-md text-[#36513D] font-extrabold ring-2 ring-[#36513D]/20'
                    : 'border-slate-200 bg-white hover:border-slate-300 text-slate-800 font-semibold'
                }`}
              >
                <div>
                  <div className="text-base font-bold tracking-tight">{lang.name}</div>
                  <div className="text-[11px] text-slate-500 font-normal">{lang.englishName}</div>
                </div>

                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                    isSelected ? 'bg-[#36513D] text-white' : 'bg-slate-100 text-transparent'
                  }`}
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                </div>
              </button>
            );
          })}
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="space-y-3 pt-1">
        <Button
          fullWidth
          size="lg"
          variant="primary"
          icon={<ArrowRight className="w-5 h-5" />}
          onClick={onContinue}
        >
          {t('welcome.getStarted')}
        </Button>

        <button
          type="button"
          onClick={onQuickDemo}
          className="w-full text-center text-xs font-bold text-[#36513D] hover:underline py-2"
        >
          {t('welcome.alreadyAccount')}
        </button>
      </div>

    </div>
  );
};
