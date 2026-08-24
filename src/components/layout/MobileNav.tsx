import React from 'react';
import { 
  LayoutDashboard, 
  Sprout, 
  Receipt, 
  Tractor, 
  MoreHorizontal 
} from 'lucide-react';
import { useFarm } from '../../context/FarmContext';
import { ActiveTab } from '../../types';

interface MobileNavProps {
  onOpenQuickAdd: () => void;
  onOpenMenu: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ onOpenQuickAdd, onOpenMenu }) => {
  const { activeTab, setActiveTab } = useFarm();

  const mainTabs: { id: ActiveTab; label: string; icon: React.ElementType }[] = [
    { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
    { id: 'crops', label: 'Crops', icon: Sprout },
    { id: 'expenses', label: 'Expenses', icon: Receipt },
    { id: 'harvest', label: 'Harvest', icon: Tractor },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 dark:bg-stone-900/95 backdrop-blur-md border-t border-stone-200 dark:border-stone-800 lg:hidden px-2 py-1 flex items-center justify-around shadow-lg">
      {mainTabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${
              isActive
                ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                : 'text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
            }`}
          >
            <Icon className={`w-5 h-5 ${isActive ? 'scale-110' : ''} transition-transform`} />
            <span className="text-[10px] mt-0.5">{tab.label}</span>
          </button>
        );
      })}

      {/* Quick Add Floating Center/Action Button */}
      <button
        onClick={onOpenQuickAdd}
        className="flex flex-col items-center justify-center py-1 px-2 text-emerald-600 dark:text-emerald-400 font-medium"
      >
        <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-md -mt-3">
          <span className="text-lg font-bold leading-none">+</span>
        </div>
        <span className="text-[10px] mt-0.5">Quick</span>
      </button>

      {/* All modules trigger */}
      <button
        onClick={onOpenMenu}
        className="flex flex-col items-center justify-center py-1 px-3 rounded-xl text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200"
      >
        <MoreHorizontal className="w-5 h-5" />
        <span className="text-[10px] mt-0.5">More</span>
      </button>
    </div>
  );
};
