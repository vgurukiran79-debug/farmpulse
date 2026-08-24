import React from 'react';
import { 
  LayoutDashboard, 
  Sprout, 
  Map, 
  Receipt, 
  FlaskConical, 
  Droplets, 
  Tractor, 
  Users, 
  TrendingUp,
  Settings,
  HelpCircle
} from 'lucide-react';
import { useFarm } from '../../context/FarmContext';
import { useAuth } from '../../context/AuthContext';
import { ActiveTab } from '../../types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { activeTab, setActiveTab, crops, irrigations, fertilizers, workers } = useFarm();
  const { setShowAuthModal } = useAuth();

  const growingCropsCount = crops.filter(c => c.status === 'growing').length;
  const pendingIrrigations = irrigations.filter(i => i.status === 'scheduled').length;
  const activeWorkersCount = workers.filter(w => w.status === 'active').length;

  const navItems: {
    id: ActiveTab;
    label: string;
    icon: React.ElementType;
    badge?: number | string;
    badgeColor?: string;
  }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'crops', label: 'Crop Records', icon: Sprout, badge: growingCropsCount > 0 ? `${growingCropsCount} active` : undefined, badgeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' },
    { id: 'land', label: 'Land Management', icon: Map },
    { id: 'expenses', label: 'Expenses', icon: Receipt },
    { id: 'fertilizer', label: 'Fertilizer & Sprays', icon: FlaskConical },
    { id: 'irrigation', label: 'Irrigation Schedule', icon: Droplets, badge: pendingIrrigations > 0 ? pendingIrrigations : undefined, badgeColor: 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300' },
    { id: 'harvest', label: 'Harvest & Sales', icon: Tractor },
    { id: 'workers', label: 'Worker Management', icon: Users, badge: activeWorkersCount > 0 ? activeWorkersCount : undefined },
    { id: 'profitloss', label: 'Profit & Loss', icon: TrendingUp, badge: 'P&L', badgeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' },
  ];

  return (
    <>
      {/* Mobile overlay backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 bg-white dark:bg-stone-900 border-r border-stone-200/90 dark:border-stone-800 transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Navigation List */}
        <div className="flex-1 px-3 py-4 space-y-1 overflow-y-auto mt-16 lg:mt-0">
          <div className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-stone-400 dark:text-stone-500">
            Farm Management
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  onClose();
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all group ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800/80'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 transition-colors ${
                      isActive
                        ? 'text-white'
                        : 'text-stone-500 dark:text-stone-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>

                {item.badge !== undefined && (
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : item.badgeColor || 'bg-stone-100 text-stone-600 dark:bg-stone-800 dark:text-stone-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Footer info box */}
        <div className="p-3 border-t border-stone-100 dark:border-stone-800 space-y-2">
          <button
            onClick={() => {
              setShowAuthModal(true);
              onClose();
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-xl transition-colors"
          >
            <Settings className="w-4 h-4 text-stone-400" />
            <span>Farm Settings</span>
          </button>

          <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-850 border border-stone-200/60 dark:border-stone-800 text-[11px] text-stone-500 dark:text-stone-400">
            <div className="flex items-center gap-1.5 font-semibold text-stone-700 dark:text-stone-300 mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Offline-First Synced
            </div>
            <p className="leading-tight">
              Data is saved automatically. Perfect for field operations.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};
