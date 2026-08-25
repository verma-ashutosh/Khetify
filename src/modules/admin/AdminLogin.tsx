import React from 'react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { ShieldAlert, KeyRound } from 'lucide-react';

export const AdminLogin: React.FC<{ onLoginSuccess: () => void }> = ({ onLoginSuccess }) => {
  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto space-y-6">
      
      <div className="text-center space-y-2 pt-4">
        <div className="w-16 h-16 rounded-2xl bg-slate-900 text-[#F2A33C] flex items-center justify-center mx-auto shadow-lg">
          <ShieldAlert className="w-9 h-9 stroke-[2.5]" />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900">Admin Control Demo</h1>
        <p className="text-xs text-slate-600">Platform administrator dashboard for Odisha pilot operations</p>
      </div>

      <Card padding="lg" className="space-y-4 border-slate-300 bg-white shadow-soft">
        <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900">
          <strong className="block font-bold">Demo Sandbox Credentials Active</strong>
          <span>Click below to log in as Platform Super Administrator.</span>
        </div>

        <Button
          fullWidth
          size="lg"
          variant="primary"
          icon={<KeyRound className="w-5 h-5" />}
          onClick={onLoginSuccess}
          className="bg-slate-900 hover:bg-slate-800"
        >
          Enter Admin Portal Demo
        </Button>
      </Card>

    </div>
  );
};
