import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  iconBgColor?: string;
  iconColor?: string;
  trend?: {
    value: string;
    isPositive: boolean;
    label?: string;
  };
  onClick?: () => void;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  iconBgColor = 'bg-emerald-50 dark:bg-emerald-950/50',
  iconColor = 'text-emerald-600 dark:text-emerald-400',
  trend,
  onClick
}) => {
  return (
    <div 
      className={`p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 shadow-xs transition-all ${
        onClick ? 'cursor-pointer hover:border-emerald-400 dark:hover:border-emerald-600 hover:shadow-md' : ''
      }`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-wider text-stone-500 dark:text-stone-400">{title}</p>
          <p className="text-2xl font-bold text-stone-900 dark:text-stone-50 tracking-tight">{value}</p>
        </div>
        <div className={`p-3 rounded-xl ${iconBgColor} ${iconColor} shrink-0`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      {(subtitle || trend) && (
        <div className="mt-3 flex items-center justify-between text-xs pt-2 border-t border-stone-100 dark:border-stone-800">
          {subtitle && <span className="text-stone-500 dark:text-stone-400">{subtitle}</span>}
          {trend && (
            <span className={`inline-flex items-center font-medium ${trend.isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
              {trend.isPositive ? '↑' : '↓'} {trend.value}
              {trend.label && <span className="text-stone-400 ml-1 font-normal">{trend.label}</span>}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
