import React from 'react';
import { useApp } from '../state/AppContext';
import { Sprout, Tractor, ShieldAlert, ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

export const Splash: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const { setRole } = useApp();

  const handleChooseRole = (r: 'farmer' | 'provider' | 'admin', path: string) => {
    setRole(r);
    onNavigate(path);
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center p-4 sm:p-6 max-w-lg mx-auto space-y-6 text-center">
      
      {/* Brand Logo & Hero Header */}
      <div className="space-y-3 pt-4">
        <div className="w-20 h-20 rounded-3xl bg-[#36513D] text-[#F2A33C] flex items-center justify-center mx-auto shadow-xl">
          <Sprout className="w-12 h-12 stroke-[2.5]" />
        </div>
        <div>
          <div className="flex items-center justify-center gap-2">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#273C2D] tracking-tight">Khetify</h1>
            <span className="text-xs uppercase font-extrabold px-2 py-0.5 rounded bg-[#F2A33C] text-[#273C2D]">
              Odisha Pilot
            </span>
          </div>
          <p className="text-sm font-semibold text-[#36513D] mt-1">Get the work done on time</p>
        </div>
        <p className="text-xs text-slate-600 max-w-xs mx-auto">
          Job-first farm services coordination marketplace for Indian small and marginal farmers.
        </p>
      </div>

      {/* Role Selection Cards */}
      <div className="w-full space-y-3">
        
        <Card
          variant="interactive"
          padding="lg"
          onClick={() => handleChooseRole('farmer', '/farmer')}
          className="flex items-center justify-between border-2 border-[#36513D]/20 bg-white hover:border-[#36513D] group"
        >
          <div className="flex items-center gap-3.5 text-left">
            <div className="w-12 h-12 rounded-2xl bg-[#EBF2EC] text-[#36513D] flex items-center justify-center shrink-0">
              <Sprout className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-900">Continue as Farmer</h3>
              <p className="text-xs text-slate-500">Book tractors, harvesters & sprayers</p>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-[#36513D] group-hover:translate-x-1 transition" />
        </Card>

        <Card
          variant="interactive"
          padding="lg"
          onClick={() => handleChooseRole('provider', '/provider')}
          className="flex items-center justify-between border-2 border-[#F2A33C]/40 bg-white hover:border-[#F2A33C] group"
        >
          <div className="flex items-center gap-3.5 text-left">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#F2A33C] flex items-center justify-center shrink-0">
              <Tractor className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-900">Continue as Provider</h3>
              <p className="text-xs text-slate-500">Accept job requests & track earnings</p>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-[#F2A33C] group-hover:translate-x-1 transition" />
        </Card>

        <Card
          variant="interactive"
          padding="md"
          onClick={() => handleChooseRole('admin', '/admin')}
          className="flex items-center justify-between border border-slate-200 bg-slate-50 hover:bg-slate-100 group"
        >
          <div className="flex items-center gap-3 text-left">
            <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0" />
            <div>
              <h4 className="font-bold text-xs text-slate-800">Admin Control Demo Portal</h4>
              <p className="text-[11px] text-slate-500">Oversee active bookings, providers & disputes</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition" />
        </Card>

      </div>

      {/* Hero Demo Script Instructions */}
      <div className="p-3.5 rounded-2xl bg-white border border-slate-200 text-left text-xs text-slate-700 space-y-1 shadow-xs">
        <span className="font-bold text-[#36513D] block">🎯 Portfolio Reviewer Quick Start:</span>
        <p className="text-[11px] text-slate-600 leading-snug">
          Click <strong>Continue as Farmer</strong> → Choose <strong>Niali, Cuttack</strong> → Select <strong>Ploughing</strong> (2 acres) → Book <strong>Prakash Das</strong> → Track Job. Then switch role to <strong>Provider</strong> to accept and advance status!
        </p>
      </div>

    </div>
  );
};
