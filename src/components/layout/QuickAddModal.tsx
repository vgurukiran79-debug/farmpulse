import React, { useState } from 'react';
import { 
  Sprout, 
  Map, 
  Receipt, 
  FlaskConical, 
  Droplets, 
  Tractor, 
  Users, 
  CheckSquare, 
  DollarSign
} from 'lucide-react';
import { Modal } from '../common/Modal';
import { useFarm } from '../../context/FarmContext';

interface QuickAddModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAction: (actionType: string) => void;
}

export const QuickAddModal: React.FC<QuickAddModalProps> = ({
  isOpen,
  onClose,
  onSelectAction
}) => {
  const actions = [
    {
      id: 'expense',
      label: 'Log Farm Expense',
      desc: 'Record seed, fuel, equipment or fertilizer costs',
      icon: Receipt,
      color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
      badge: 'Financial'
    },
    {
      id: 'crop',
      label: 'Plant / Sowing Entry',
      desc: 'Add a new crop planted on a specific field',
      icon: Sprout,
      color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
      badge: 'Crops'
    },
    {
      id: 'harvest',
      label: 'Record Harvest & Sales',
      desc: 'Log crop yield, quality grade and sale price',
      icon: Tractor,
      color: 'bg-amber-600/10 text-amber-700 dark:text-amber-300',
      badge: 'Yield'
    },
    {
      id: 'fertilizer',
      label: 'Fertilizer Application',
      desc: 'Log chemical, bio, or organic spray treatment',
      icon: FlaskConical,
      color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
      badge: 'Treatment'
    },
    {
      id: 'irrigation',
      label: 'Schedule Irrigation',
      desc: 'Set watering run, duration, and water source',
      icon: Droplets,
      color: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
      badge: 'Water'
    },
    {
      id: 'attendance',
      label: 'Mark Daily Attendance',
      desc: 'Quick check-in for farm labor crew',
      icon: CheckSquare,
      color: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
      badge: 'Workers'
    },
    {
      id: 'payment',
      label: 'Worker Wage Payment',
      desc: 'Record salary, daily wage or advance payout',
      icon: DollarSign,
      color: 'bg-emerald-600/10 text-emerald-700 dark:text-emerald-300',
      badge: 'Payroll'
    },
    {
      id: 'land',
      label: 'Add New Field Plot',
      desc: 'Register a new acreage parcel or leased plot',
      icon: Map,
      color: 'bg-teal-500/10 text-teal-600 dark:text-teal-400',
      badge: 'Land'
    }
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Quick Farm Action"
      subtitle="Select an operation to log directly into your farm ledger"
      maxWidth="2xl"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {actions.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => {
                onClose();
                onSelectAction(item.id);
              }}
              className="flex items-start gap-3.5 p-3.5 rounded-xl border border-stone-200/90 dark:border-stone-800 bg-white dark:bg-stone-850 hover:bg-stone-50 dark:hover:bg-stone-800 hover:border-emerald-500/50 dark:hover:border-emerald-500/50 transition-all text-left group"
            >
              <div className={`p-3 rounded-xl ${item.color} shrink-0 group-hover:scale-105 transition-transform`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-stone-900 dark:text-stone-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors truncate">
                    {item.label}
                  </span>
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 shrink-0">
                    {item.badge}
                  </span>
                </div>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 line-clamp-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </Modal>
  );
};
