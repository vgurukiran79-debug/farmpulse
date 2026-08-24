import React, { useState } from 'react';
import { 
  CloudSun, 
  Droplets, 
  Wind, 
  Thermometer, 
  Sun, 
  CloudRain, 
  AlertTriangle, 
  CheckCircle2,
  RefreshCw
} from 'lucide-react';
import { useFarm } from '../../context/FarmContext';

export const WeatherAdvisory: React.FC = () => {
  const { userProfile } = useFarm();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 600);
  };

  return (
    <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-900 to-stone-900 text-white shadow-md border border-emerald-800/40 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-0 -mt-8 -mr-8 w-40 h-40 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between relative z-10 pb-3 border-b border-emerald-800/60">
        <div className="flex items-center gap-2">
          <CloudSun className="w-5 h-5 text-amber-400" />
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
            Field Weather & Spray Advisory
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs text-emerald-300">
          <span>{userProfile.location || 'Local Farm Field'}</span>
          <button 
            onClick={handleRefresh}
            className={`p-1 hover:bg-emerald-800/60 rounded-md transition-colors ${isRefreshing ? 'animate-spin' : ''}`}
            title="Refresh weather data"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Current Conditions Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-400/20 text-amber-300">
            <Thermometer className="w-5 h-5" />
          </div>
          <div>
            <p className="text-2xl font-bold tracking-tight">76°F</p>
            <p className="text-[11px] text-emerald-200/80">Partly Sunny</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-sky-400/20 text-sky-300">
            <Droplets className="w-5 h-5" />
          </div>
          <div>
            <p className="text-lg font-bold">54%</p>
            <p className="text-[11px] text-emerald-200/80">Humidity</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-teal-400/20 text-teal-300">
            <Wind className="w-5 h-5" />
          </div>
          <div>
            <p className="text-lg font-bold">6 mph</p>
            <p className="text-[11px] text-emerald-200/80">Wind (NW)</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-400/20 text-indigo-300">
            <CloudRain className="w-5 h-5" />
          </div>
          <div>
            <p className="text-lg font-bold">10%</p>
            <p className="text-[11px] text-emerald-200/80">Precip Chance</p>
          </div>
        </div>
      </div>

      {/* Actionable Agronomy Insights */}
      <div className="pt-3 border-t border-emerald-800/50 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs relative z-10">
        <div className="flex items-start gap-2 bg-emerald-950/60 p-2.5 rounded-xl border border-emerald-700/40">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <p className="text-emerald-100 leading-snug">
            <strong className="text-white font-semibold">Optimal Spray Window:</strong> Low wind speed (&lt;8 mph) and dry foliage make today ideal for foliar nutrition & bio-sprays.
          </p>
        </div>

        <div className="flex items-start gap-2 bg-emerald-950/60 p-2.5 rounded-xl border border-emerald-700/40">
          <Sun className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <p className="text-emerald-100 leading-snug">
            <strong className="text-white font-semibold">Irrigation Tip:</strong> Moderate evapo-transpiration rate. Morning drip cycles recommended to prevent heat stress.
          </p>
        </div>
      </div>
    </div>
  );
};
