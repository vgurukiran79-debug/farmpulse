import React from 'react';
import { 
  Sprout, 
  Map, 
  Receipt, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Droplets, 
  FlaskConical, 
  Tractor, 
  ArrowUpRight, 
  CheckCircle2, 
  Clock, 
  Calendar,
  Layers
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { useFarm } from '../../context/FarmContext';
import { StatCard } from '../common/StatCard';
import { Badge } from '../common/Badge';
import { WeatherAdvisory } from '../weather/WeatherAdvisory';

interface OverviewDashboardProps {
  onOpenQuickAdd: (actionType?: string) => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  seeds: '#10b981',
  fertilizer: '#8b5cf6',
  labor: '#3b82f6',
  fuel: '#f59e0b',
  equipment: '#ec4899',
  irrigation: '#06b6d4',
  pesticide: '#ef4444',
  maintenance: '#64748b',
  misc: '#a8a29e'
};

export const OverviewDashboard: React.FC<OverviewDashboardProps> = ({ onOpenQuickAdd }) => {
  const { 
    userProfile, 
    lands, 
    crops, 
    expenses, 
    fertilizers, 
    irrigations, 
    harvests, 
    workers, 
    totalLandArea, 
    activeLandArea, 
    totalRevenue, 
    totalExpenses, 
    netProfit, 
    profitMargin, 
    formatCurrency, 
    setActiveTab,
    toggleIrrigationStatus
  } = useFarm();

  // Growing crops
  const activeCrops = crops.filter(c => c.status === 'growing');
  const plannedCrops = crops.filter(c => c.status === 'planned');
  const activeWorkers = workers.filter(w => w.status === 'active');

  // Month breakdown calculation for Profit/Loss chart
  const months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
  const monthlyData = [
    { month: 'Apr', Revenue: 0, Expenses: 5050, Net: -5050 },
    { month: 'May', Revenue: 0, Expenses: 3080, Net: -3080 },
    { month: 'Jun', Revenue: 0, Expenses: 3040, Net: -3040 },
    { month: 'Jul', Revenue: 27336, Expenses: 4270, Net: 23066 },
    { month: 'Aug', Revenue: 12600, Expenses: 1950, Net: 10650 },
    { month: 'Sep (Est)', Revenue: 49500, Expenses: 3200, Net: 46300 },
  ];

  // Expenses aggregated by category
  const expenseCatMap: Record<string, number> = {};
  expenses.forEach(e => {
    expenseCatMap[e.category] = (expenseCatMap[e.category] || 0) + e.amount;
  });

  const pieData = Object.keys(expenseCatMap).map(cat => ({
    name: cat.charAt(0).toUpperCase() + cat.slice(1),
    value: expenseCatMap[cat],
    color: CATEGORY_COLORS[cat] || '#64748b'
  }));

  // Top performing crops by estimated or realized profit
  const cropPerformance = crops.map(crop => {
    const cropHarvests = harvests.filter(h => h.cropId === crop.id);
    const revenue = cropHarvests.reduce((sum, h) => sum + h.totalRevenue, 0) || (crop.estimatedRevenue || 0);
    
    const cropExpenses = expenses
      .filter(e => e.cropId === crop.id)
      .reduce((sum, e) => sum + e.amount, 0);

    const estProfit = revenue - cropExpenses;
    const land = lands.find(l => l.id === crop.fieldId);

    return {
      crop,
      fieldName: land?.name || 'Unassigned',
      revenue,
      expenses: cropExpenses,
      profit: estProfit
    };
  }).sort((a, b) => b.profit - a.profit);

  // Upcoming Field Tasks
  const todayStr = new Date().toISOString().split('T')[0];
  const pendingIrrigations = irrigations.filter(i => i.status === 'scheduled').slice(0, 3);
  const upcomingFertilizers = fertilizers.filter(f => f.nextApplicationDate).slice(0, 3);

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Welcome Banner with Quick Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-gradient-to-r from-emerald-700 via-emerald-800 to-teal-900 text-white shadow-md">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/30 text-emerald-100 text-xs font-semibold uppercase tracking-wider border border-emerald-400/30">
              Farm Dashboard
            </span>
            <span className="text-emerald-200 text-xs">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            {userProfile.farmName}
          </h1>
          <p className="text-xs sm:text-sm text-emerald-100/90 mt-0.5">
            Welcome back, {userProfile.name}. All field records, crops, and financial logs are synced.
          </p>
        </div>

        {/* Action Shortcut Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => onOpenQuickAdd('expense')}
            className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 active:bg-white/30 text-white text-xs font-semibold backdrop-blur-xs transition-all flex items-center gap-1.5"
          >
            <Receipt className="w-3.5 h-3.5 text-amber-300" />
            <span>+ Expense</span>
          </button>
          <button
            onClick={() => onOpenQuickAdd('crop')}
            className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 active:bg-white/30 text-white text-xs font-semibold backdrop-blur-xs transition-all flex items-center gap-1.5"
          >
            <Sprout className="w-3.5 h-3.5 text-emerald-300" />
            <span>+ Sowing</span>
          </button>
          <button
            onClick={() => onOpenQuickAdd('harvest')}
            className="px-3.5 py-2 rounded-xl bg-white text-emerald-900 hover:bg-emerald-50 text-xs font-bold shadow-xs transition-all flex items-center gap-1.5"
          >
            <Tractor className="w-3.5 h-3.5 text-emerald-700" />
            <span>+ Harvest</span>
          </button>
        </div>
      </div>

      {/* Key Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Land Usage"
          value={`${activeLandArea.toFixed(1)} / ${totalLandArea.toFixed(1)} ${userProfile.areaUnit}`}
          subtitle={`${Math.round((activeLandArea / (totalLandArea || 1)) * 100)}% acreage actively planted`}
          icon={Map}
          iconBgColor="bg-emerald-50 dark:bg-emerald-950/50"
          iconColor="text-emerald-600 dark:text-emerald-400"
          onClick={() => setActiveTab('land')}
        />

        <StatCard
          title="Active Crops"
          value={activeCrops.length}
          subtitle={`${plannedCrops.length} planned for next rotation`}
          icon={Sprout}
          iconBgColor="bg-teal-50 dark:bg-teal-950/50"
          iconColor="text-teal-600 dark:text-teal-400"
          onClick={() => setActiveTab('crops')}
        />

        <StatCard
          title="Total Farm Revenue"
          value={formatCurrency(totalRevenue)}
          subtitle="Realized harvest & market sales"
          icon={TrendingUp}
          iconBgColor="bg-sky-50 dark:bg-sky-950/50"
          iconColor="text-sky-600 dark:text-sky-400"
          trend={{ value: '+14%', isPositive: true, label: 'vs target' }}
          onClick={() => setActiveTab('harvest')}
        />

        <StatCard
          title="Net Farm Profit"
          value={formatCurrency(netProfit)}
          subtitle={`Margin: ${profitMargin.toFixed(1)}% | Exp: ${formatCurrency(totalExpenses)}`}
          icon={netProfit >= 0 ? TrendingUp : TrendingDown}
          iconBgColor={netProfit >= 0 ? "bg-emerald-50 dark:bg-emerald-950/50" : "bg-rose-50 dark:bg-rose-950/50"}
          iconColor={netProfit >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}
          trend={{ value: `${profitMargin.toFixed(0)}%`, isPositive: netProfit >= 0, label: 'ROI' }}
          onClick={() => setActiveTab('profitloss')}
        />
      </div>

      {/* Weather & Field Spray Advisory */}
      <WeatherAdvisory />

      {/* Visual Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Monthly Profit/Loss Chart (2 columns) */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100">
                Monthly Profit & Loss Trend
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Revenue from harvests vs Operating expenses
              </p>
            </div>
            <button
              onClick={() => setActiveTab('profitloss')}
              className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 flex items-center gap-1"
            >
              <span>Full Financials</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#888888" />
                <YAxis tick={{ fontSize: 12 }} stroke="#888888" tickFormatter={(val) => `$${val / 1000}k`} />
                <Tooltip 
                  formatter={(value: any) => [formatCurrency(Number(value)), '']}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                <Bar dataKey="Revenue" fill="#10b981" radius={[4, 4, 0, 0]} name="Harvest Revenue" />
                <Bar dataKey="Expenses" fill="#f43f5e" radius={[4, 4, 0, 0]} name="Operating Expenses" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Expense Category Breakdown (1 column) */}
        <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 shadow-xs flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100">
                Expense Breakdown
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Total: {formatCurrency(totalExpenses)}
              </p>
            </div>
            <button
              onClick={() => setActiveTab('expenses')}
              className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400"
            >
              View Logs
            </button>
          </div>

          <div className="h-48 w-full flex-1 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(val: any) => formatCurrency(Number(val))} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Category Legend list */}
          <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 pt-2 border-t border-stone-100 dark:border-stone-800 text-[11px]">
            {pieData.slice(0, 6).map((item) => (
              <div key={item.name} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-stone-600 dark:text-stone-400 truncate">{item.name}</span>
                <span className="font-semibold text-stone-900 dark:text-stone-200 ml-auto">{formatCurrency(item.value)}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Two Columns: Top Crops & Field Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Top-performing Crops */}
        <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
                <Sprout className="w-4 h-4 text-emerald-600" />
                Top Performing Crops
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Ranked by estimated net crop profitability
              </p>
            </div>
            <button
              onClick={() => setActiveTab('crops')}
              className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400"
            >
              All Crops ({crops.length})
            </button>
          </div>

          <div className="space-y-3">
            {cropPerformance.slice(0, 4).map(({ crop, fieldName, revenue, expenses: exp, profit }) => (
              <div
                key={crop.id}
                onClick={() => setActiveTab('crops')}
                className="p-3 rounded-xl border border-stone-100 dark:border-stone-800 hover:border-emerald-300 dark:hover:border-emerald-800 bg-stone-50/50 dark:bg-stone-850/50 hover:bg-stone-50 dark:hover:bg-stone-800 transition-all cursor-pointer flex items-center justify-between gap-3"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-stone-900 dark:text-stone-100 truncate">
                      {crop.name}
                    </span>
                    <Badge 
                      variant={crop.status === 'harvested' ? 'purple' : crop.status === 'growing' ? 'green' : 'amber'}
                      size="sm"
                    >
                      {crop.growthStage || crop.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-stone-500 dark:text-stone-400 mt-1">
                    <span>{fieldName}</span>
                    <span>•</span>
                    <span>{crop.area} {userProfile.areaUnit}</span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 block">
                    +{formatCurrency(profit)}
                  </span>
                  <span className="text-[10px] text-stone-400">
                    Rev: {formatCurrency(revenue)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Field Reminders & Schedule */}
        <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-sky-600" />
                Scheduled Field Activities
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Upcoming watering runs & fertilizer treatments
              </p>
            </div>
            <span className="text-xs px-2 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300">
              Today: {todayStr}
            </span>
          </div>

          <div className="space-y-3">
            {pendingIrrigations.map(item => {
              const field = lands.find(l => l.id === item.fieldId);
              return (
                <div
                  key={item.id}
                  className="p-3 rounded-xl border border-sky-100 dark:border-sky-950 bg-sky-50/40 dark:bg-sky-950/20 flex items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <div className="p-2 rounded-lg bg-sky-100 text-sky-700 dark:bg-sky-900 dark:text-sky-300 shrink-0">
                      <Droplets className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-stone-900 dark:text-stone-100 truncate">
                        Irrigation: {field?.name || 'Plot'}
                      </p>
                      <p className="text-[11px] text-stone-500 dark:text-stone-400">
                        {item.waterSource} • {item.durationMinutes} mins • {item.scheduledDate} {item.scheduledTime || ''}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleIrrigationStatus(item.id, 'completed')}
                    className="px-2.5 py-1 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-medium shrink-0 flex items-center gap-1 shadow-2xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Done</span>
                  </button>
                </div>
              );
            })}

            {upcomingFertilizers.map(item => {
              const field = lands.find(l => l.id === item.fieldId);
              return (
                <div
                  key={item.id}
                  className="p-3 rounded-xl border border-purple-100 dark:border-purple-950 bg-purple-50/40 dark:bg-purple-950/20 flex items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <div className="p-2 rounded-lg bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300 shrink-0">
                      <FlaskConical className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-stone-900 dark:text-stone-100 truncate">
                        Spray/Feed: {item.name}
                      </p>
                      <p className="text-[11px] text-stone-500 dark:text-stone-400">
                        {field?.name || 'Field'} • {item.quantity} {item.unit} • Due: {item.nextApplicationDate}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab('fertilizer')}
                    className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 text-xs font-medium shrink-0"
                  >
                    View
                  </button>
                </div>
              );
            })}

            {pendingIrrigations.length === 0 && upcomingFertilizers.length === 0 && (
              <div className="py-8 text-center text-xs text-stone-500 dark:text-stone-400">
                <CheckCircle2 className="w-6 h-6 mx-auto mb-2 text-emerald-600" />
                No pending irrigation or spray tasks scheduled for today.
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
