import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Percent, 
  Sprout, 
  Map, 
  Download, 
  ArrowUpRight, 
  ArrowDownRight,
  PieChart as PieIcon,
  Layers,
  Sparkles,
  Printer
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
import { Badge } from '../common/Badge';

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

export const ProfitLossModule: React.FC = () => {
  const { 
    crops, 
    lands, 
    expenses, 
    harvests, 
    fertilizers, 
    workers, 
    totalRevenue, 
    totalExpenses, 
    netProfit, 
    profitMargin, 
    userProfile, 
    formatCurrency 
  } = useFarm();

  const [activeAnalysisView, setActiveAnalysisView] = useState<'crop' | 'field' | 'category'>('crop');

  // Calculate Crop-by-Crop Profitability
  const cropFinancials = crops.map(crop => {
    const cropHarvests = harvests.filter(h => h.cropId === crop.id);
    const realizedRevenue = cropHarvests.reduce((sum, h) => sum + h.totalRevenue, 0);
    const totalRev = realizedRevenue || (crop.estimatedRevenue || 0);

    // Direct Expenses
    const directExpenses = expenses
      .filter(e => e.cropId === crop.id || (e.fieldId === crop.fieldId && !e.cropId))
      .reduce((sum, e) => sum + e.amount, 0);

    // Fertilizer specific expenses
    const fertExpenses = fertilizers
      .filter(f => f.cropId === crop.id || f.fieldId === crop.fieldId)
      .reduce((sum, f) => sum + f.cost, 0);

    const totalCost = directExpenses + fertExpenses;
    const net = totalRev - totalCost;
    const margin = totalRev > 0 ? (net / totalRev) * 100 : 0;
    const profitPerAcre = crop.area > 0 ? net / crop.area : 0;
    const land = lands.find(l => l.id === crop.fieldId);

    return {
      crop,
      fieldName: land?.name || 'Unassigned',
      revenue: totalRev,
      costs: totalCost,
      netProfit: net,
      margin,
      profitPerAcre,
      isRealized: realizedRevenue > 0
    };
  }).sort((a, b) => b.netProfit - a.netProfit);

  // Calculate Field-by-Field Profitability
  const fieldFinancials = lands.map(land => {
    const fieldCrops = crops.filter(c => c.fieldId === land.id);
    const cropIds = fieldCrops.map(c => c.id);

    const revenue = harvests
      .filter(h => cropIds.includes(h.cropId))
      .reduce((sum, h) => sum + h.totalRevenue, 0) ||
      fieldCrops.reduce((sum, c) => sum + (c.estimatedRevenue || 0), 0);

    const fieldExpenses = expenses
      .filter(e => e.fieldId === land.id || (e.cropId && cropIds.includes(e.cropId)))
      .reduce((sum, e) => sum + e.amount, 0);

    const leaseCost = land.ownershipStatus === 'leased' ? (land.leaseCostPerYear || 0) : 0;
    const totalCost = fieldExpenses + leaseCost;
    const net = revenue - totalCost;
    const margin = revenue > 0 ? (net / revenue) * 100 : 0;

    return {
      land,
      plantedArea: fieldCrops.reduce((sum, c) => sum + c.area, 0),
      revenue,
      costs: totalCost,
      netProfit: net,
      margin
    };
  });

  // Aggregated Category Breakdown
  const expenseCatMap: Record<string, number> = {};
  expenses.forEach(e => {
    expenseCatMap[e.category] = (expenseCatMap[e.category] || 0) + e.amount;
  });

  const categoryData = Object.keys(expenseCatMap).map(cat => ({
    name: cat.charAt(0).toUpperCase() + cat.slice(1),
    value: expenseCatMap[cat],
    color: CATEGORY_COLORS[cat] || '#64748b'
  }));

  // Bar Chart Data for Crop Comparison
  const chartData = cropFinancials.map(cf => ({
    name: cf.crop.name,
    Revenue: cf.revenue,
    Expenses: cf.costs,
    Profit: cf.netProfit
  }));

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      
      {/* Header with Print & Export */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            Farm Profit & Loss Statement
          </h2>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            Comprehensive financial analysis, crop ROI, field margins, and cost accounting
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-200 text-xs font-semibold rounded-xl transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* Main Financial KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-stone-400">Total Harvest Gross</span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-stone-900 dark:text-stone-100 mt-2">
            {formatCurrency(totalRevenue)}
          </p>
          <div className="flex items-center gap-1 text-xs text-emerald-600 font-semibold mt-1">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>Market sales revenue</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-stone-400">Total Farm Expenses</span>
            <div className="p-2 rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-950/50">
              <ArrowDownRight className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-stone-900 dark:text-stone-100 mt-2">
            {formatCurrency(totalExpenses)}
          </p>
          <div className="flex items-center gap-1 text-xs text-stone-500 mt-1">
            <span>Inputs, labor, diesel & leases</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-stone-400">Net Farm Profit</span>
            <div className={`p-2 rounded-xl ${netProfit >= 0 ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50' : 'bg-rose-50 text-rose-600 dark:bg-rose-950/50'}`}>
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <p className={`text-2xl font-bold mt-2 ${netProfit >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600'}`}>
            {formatCurrency(netProfit)}
          </p>
          <div className="flex items-center gap-1 text-xs text-stone-500 mt-1">
            <span>Operating bottom line</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-stone-400">Profit Margin %</span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/50">
              <Percent className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-stone-900 dark:text-stone-100 mt-2">
            {profitMargin.toFixed(1)}%
          </p>
          <div className="flex items-center gap-1 text-xs text-emerald-600 font-semibold mt-1">
            <span>ROI on operational capital</span>
          </div>
        </div>

      </div>

      {/* Comparison Chart */}
      <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100">
              Crop Financial Comparison: Revenue vs Input Expenses vs Net Return
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Direct comparison of gross sales against seed, fertilizer, and harvest labor costs
            </p>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#888888" />
              <YAxis tick={{ fontSize: 12 }} stroke="#888888" tickFormatter={(val) => `$${val / 1000}k`} />
              <Tooltip 
                formatter={(val: any) => [formatCurrency(Number(val)), '']}
                contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }}
              />
              <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
              <Bar dataKey="Revenue" fill="#10b981" radius={[4, 4, 0, 0]} name="Gross Revenue" />
              <Bar dataKey="Expenses" fill="#f43f5e" radius={[4, 4, 0, 0]} name="Total Costs" />
              <Bar dataKey="Profit" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Net Profit" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Analysis View Selector */}
      <div className="flex items-center justify-between border-b border-stone-200 dark:border-stone-800 pb-2">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveAnalysisView('crop')}
            className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeAnalysisView === 'crop'
                ? 'bg-emerald-600 text-white shadow-2xs'
                : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300'
            }`}
          >
            Crop-Wise Economics
          </button>
          <button
            onClick={() => setActiveAnalysisView('field')}
            className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeAnalysisView === 'field'
                ? 'bg-emerald-600 text-white shadow-2xs'
                : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300'
            }`}
          >
            Field / Plot Economics
          </button>
          <button
            onClick={() => setActiveAnalysisView('category')}
            className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeAnalysisView === 'category'
                ? 'bg-emerald-600 text-white shadow-2xs'
                : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300'
            }`}
          >
            Cost Category Distribution
          </button>
        </div>
      </div>

      {/* TABLE 1: CROP-BY-CROP */}
      {activeAnalysisView === 'crop' && (
        <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200/90 dark:border-stone-800 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-stone-50 dark:bg-stone-850/70 text-stone-500 dark:text-stone-400 text-[11px] uppercase font-semibold border-b border-stone-200 dark:border-stone-800">
                <tr>
                  <th className="px-4 py-3">Crop & Variety</th>
                  <th className="px-4 py-3">Field</th>
                  <th className="px-4 py-3">Area ({userProfile.areaUnit})</th>
                  <th className="px-4 py-3 text-right">Gross Revenue</th>
                  <th className="px-4 py-3 text-right">Production Costs</th>
                  <th className="px-4 py-3 text-right">Net Profit</th>
                  <th className="px-4 py-3 text-right">Profit / {userProfile.areaUnit}</th>
                  <th className="px-4 py-3 text-center">Margin %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                {cropFinancials.map(cf => (
                  <tr key={cf.crop.id} className="hover:bg-stone-50/70 dark:hover:bg-stone-800/40">
                    <td className="px-4 py-3">
                      <p className="font-bold text-stone-900 dark:text-stone-100">{cf.crop.name}</p>
                      <p className="text-[11px] text-stone-400">{cf.crop.variety || 'Standard'}</p>
                    </td>

                    <td className="px-4 py-3 text-stone-600 dark:text-stone-300">
                      {cf.fieldName}
                    </td>

                    <td className="px-4 py-3 font-semibold text-stone-800 dark:text-stone-200">
                      {cf.crop.area}
                    </td>

                    <td className="px-4 py-3 text-right font-semibold text-emerald-600 dark:text-emerald-400">
                      {formatCurrency(cf.revenue)}
                    </td>

                    <td className="px-4 py-3 text-right text-rose-600 dark:text-rose-400">
                      {formatCurrency(cf.costs)}
                    </td>

                    <td className="px-4 py-3 text-right font-bold text-stone-900 dark:text-stone-100">
                      {formatCurrency(cf.netProfit)}
                    </td>

                    <td className="px-4 py-3 text-right font-bold text-emerald-700 dark:text-emerald-300">
                      {formatCurrency(cf.profitPerAcre)}/{userProfile.areaUnit}
                    </td>

                    <td className="px-4 py-3 text-center">
                      <Badge variant={cf.margin >= 50 ? 'green' : cf.margin >= 20 ? 'amber' : 'red'}>
                        {cf.margin.toFixed(1)}%
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TABLE 2: FIELD-BY-FIELD */}
      {activeAnalysisView === 'field' && (
        <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200/90 dark:border-stone-800 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-stone-50 dark:bg-stone-850/70 text-stone-500 dark:text-stone-400 text-[11px] uppercase font-semibold border-b border-stone-200 dark:border-stone-800">
                <tr>
                  <th className="px-4 py-3">Field Name</th>
                  <th className="px-4 py-3">Total Size</th>
                  <th className="px-4 py-3">Ownership</th>
                  <th className="px-4 py-3 text-right">Revenue Generated</th>
                  <th className="px-4 py-3 text-right">Total Plot Costs</th>
                  <th className="px-4 py-3 text-right">Net Plot Margin</th>
                  <th className="px-4 py-3 text-center">Margin %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                {fieldFinancials.map(ff => (
                  <tr key={ff.land.id} className="hover:bg-stone-50/70 dark:hover:bg-stone-800/40">
                    <td className="px-4 py-3 font-bold text-stone-900 dark:text-stone-100">
                      {ff.land.name}
                    </td>
                    <td className="px-4 py-3 text-stone-600 dark:text-stone-300">
                      {ff.land.sizeInAcres} {userProfile.areaUnit} ({ff.land.soilType} Soil)
                    </td>
                    <td className="px-4 py-3 capitalize text-stone-500">
                      <Badge variant={ff.land.ownershipStatus === 'owned' ? 'green' : 'amber'}>
                        {ff.land.ownershipStatus}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-emerald-600 dark:text-emerald-400">
                      {formatCurrency(ff.revenue)}
                    </td>
                    <td className="px-4 py-3 text-right text-rose-600">
                      {formatCurrency(ff.costs)}
                    </td>
                    <td className="px-4 py-3 text-right font-bold text-stone-900 dark:text-stone-100">
                      {formatCurrency(ff.netProfit)}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <Badge variant={ff.margin >= 50 ? 'green' : ff.margin >= 20 ? 'amber' : 'red'}>
                        {ff.margin.toFixed(1)}%
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 3: CATEGORY DISTRIBUTION */}
      {activeAnalysisView === 'category' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 shadow-xs">
            <h4 className="text-sm font-bold text-stone-900 dark:text-stone-100 mb-2">
              Expense Distribution
            </h4>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val: any) => formatCurrency(Number(val))} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 shadow-xs flex flex-col justify-center space-y-3">
            <h4 className="text-sm font-bold text-stone-900 dark:text-stone-100">
              Agronomic Cost Optimization Insights
            </h4>
            
            <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-xs text-stone-700 dark:text-stone-300">
              <div className="flex items-center gap-1.5 font-bold text-emerald-900 dark:text-emerald-300 mb-1">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                Highest Margin Crop: {cropFinancials[0]?.crop.name || 'Corn'} ({cropFinancials[0]?.margin.toFixed(0)}%)
              </div>
              <p>Consider allocating additional acreage to {cropFinancials[0]?.crop.name || 'Corn'} in the upcoming planting rotation to maximize overall farm return.</p>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-xs text-stone-700 dark:text-stone-300">
              <div className="flex items-center gap-1.5 font-bold text-amber-900 dark:text-amber-300 mb-1">
                <TrendingUp className="w-4 h-4 text-amber-600" />
                Input Cost Ratio: {((totalExpenses / (totalRevenue || 1)) * 100).toFixed(1)}%
              </div>
              <p>Direct farm expenses represent {((totalExpenses / (totalRevenue || 1)) * 100).toFixed(1)}% of gross harvest revenue, indicating sound cost control.</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
