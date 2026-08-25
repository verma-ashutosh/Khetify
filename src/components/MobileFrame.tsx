import React from 'react';
import { useApp } from '../state/AppContext';
import { Wifi, Battery, Signal, Smartphone } from 'lucide-react';

export const MobileFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isMobileSimulator, setIsMobileSimulator } = useApp();

  if (!isMobileSimulator) {
    return <div className="min-h-screen pb-24">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-slate-950 py-6 px-4 flex flex-col items-center justify-center transition-all">
      {/* Device Header Bar */}
      <div className="mb-3 text-center flex items-center gap-3">
        <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 bg-slate-800/80 px-3 py-1 rounded-full border border-slate-700">
          <Smartphone className="w-3.5 h-3.5 text-[#F2A33C]" />
          PWA Mobile Frame Mode Active
        </span>
        <button
          onClick={() => setIsMobileSimulator(false)}
          className="text-xs text-slate-400 hover:text-white underline"
        >
          Exit Frame
        </button>
      </div>

      {/* Mock Phone Body */}
      <div className="w-full max-w-[420px] h-[850px] bg-[#F5F1EA] rounded-[48px] shadow-2xl border-[10px] border-slate-800 relative overflow-hidden flex flex-col">
        
        {/* Dynamic Island / Notch */}
        <div className="w-full bg-[#36513D] pt-3 pb-1 px-6 flex items-center justify-between text-white text-[12px] font-medium shrink-0 select-none">
          <span>09:41</span>
          <div className="w-24 h-4 bg-slate-900 rounded-full flex items-center justify-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            <span className="w-2 h-2 rounded-full bg-slate-700" />
          </div>
          <div className="flex items-center gap-1.5 text-xs">
            <Signal className="w-3 h-3" />
            <Wifi className="w-3 h-3" />
            <Battery className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Phone Content Screen */}
        <div className="flex-1 overflow-y-auto relative pb-20">
          {children}
        </div>

        {/* Home Indicator Bar */}
        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-400/50 rounded-full pointer-events-none z-50" />
      </div>
    </div>
  );
};
