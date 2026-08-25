import React from 'react';
import { useApp } from '../../state/AppContext';
import { Booking } from '../../models/types';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { StatusChip } from '../../components/StatusChip';
import { ShieldCheck, Tractor, AlertTriangle, ArrowRight, IndianRupee } from 'lucide-react';

interface AdminDashboardProps {
  onSelectBooking: (b: Booking) => void;
  onNavigateToProviders: () => void;
  onNavigateToEquipment: () => void;
  onNavigateToDisputes: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  onSelectBooking,
  onNavigateToProviders,
  onNavigateToEquipment,
  onNavigateToDisputes
}) => {
  const { bookings, providers, machines, farmers } = useApp();

  const totalGMV = bookings.reduce((sum, b) => sum + b.estimatedTotal, 0);
  const activeBookings = bookings.filter(
    (b) => !['FARMER_CONFIRMED', 'CANCELLED'].includes(b.status)
  );
  const disputedBookings = bookings.filter((b) => b.status === 'DISPUTED');

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto space-y-6 pb-24">
      
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Admin Control Center</h1>
          <p className="text-xs text-slate-500">Odisha Pilot Services Oversight</p>
        </div>
        <span className="px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-bold">
          Super Admin
        </span>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card padding="sm" className="bg-slate-900 text-white space-y-1">
          <span className="text-[11px] text-slate-400 font-medium">Total Bookings</span>
          <span className="text-xl font-extrabold block text-[#F2A33C]">{bookings.length}</span>
        </Card>

        <Card padding="sm" className="bg-slate-900 text-white space-y-1">
          <span className="text-[11px] text-slate-400 font-medium">Active Jobs</span>
          <span className="text-xl font-extrabold block text-emerald-400">{activeBookings.length}</span>
        </Card>

        <Card padding="sm" className="bg-slate-900 text-white space-y-1">
          <span className="text-[11px] text-slate-400 font-medium">Total GMV</span>
          <span className="text-lg font-extrabold block text-white flex items-center">
            <IndianRupee className="w-3.5 h-3.5 text-[#F2A33C]" />
            {totalGMV.toLocaleString('en-IN')}
          </span>
        </Card>

        <Card padding="sm" className="bg-slate-900 text-white space-y-1">
          <span className="text-[11px] text-slate-400 font-medium">Providers</span>
          <span className="text-xl font-extrabold block text-indigo-300">{providers.length}</span>
        </Card>
      </div>

      {/* Quick Navigation Panels */}
      <div className="grid grid-cols-3 gap-3">
        <button
          onClick={onNavigateToProviders}
          className="p-3 rounded-xl bg-white border border-slate-200 hover:border-[#36513D] text-left transition space-y-1 shadow-xs"
        >
          <ShieldCheck className="w-5 h-5 text-[#36513D]" />
          <span className="text-xs font-bold block text-slate-800">Manage Providers ({providers.length})</span>
        </button>

        <button
          onClick={onNavigateToEquipment}
          className="p-3 rounded-xl bg-white border border-slate-200 hover:border-[#36513D] text-left transition space-y-1 shadow-xs"
        >
          <Tractor className="w-5 h-5 text-[#F2A33C]" />
          <span className="text-xs font-bold block text-slate-800">Equipment ({machines.length})</span>
        </button>

        <button
          onClick={onNavigateToDisputes}
          className="p-3 rounded-xl bg-white border border-slate-200 hover:border-rose-500 text-left transition space-y-1 shadow-xs"
        >
          <AlertTriangle className="w-5 h-5 text-rose-600" />
          <span className="text-xs font-bold block text-slate-800">Disputes ({disputedBookings.length})</span>
        </button>
      </div>

      {/* Active Bookings Queue */}
      <div className="space-y-3">
        <h3 className="font-extrabold text-base text-slate-900">All System Bookings</h3>

        <div className="space-y-3">
          {bookings.map((b) => {
            const farmer = farmers.find((f) => f.id === b.farmerId) || farmers[0];
            const provider = providers.find((p) => p.id === b.providerId) || providers[0];

            return (
              <Card
                key={b.id}
                variant="interactive"
                padding="md"
                onClick={() => onSelectBooking(b)}
                className="space-y-2 border-slate-200"
              >
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-xs text-slate-900">#{b.id}</span>
                  <StatusChip status={b.status} size="sm" />
                </div>

                <div className="flex flex-wrap items-center justify-between text-xs text-slate-700">
                  <span>Farmer: <strong>{farmer.name}</strong></span>
                  <span>Provider: <strong>{provider.name}</strong></span>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <span>{b.jobType} • {b.areaAcres} Acres</span>
                  <span className="font-bold text-[#36513D]">₹{b.estimatedTotal.toLocaleString('en-IN')}</span>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

    </div>
  );
};
