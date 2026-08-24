import React, { useState } from 'react';
import { 
  FlaskConical, 
  Plus, 
  Calendar, 
  Clock, 
  Edit3, 
  Trash2, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle2,
  Droplets,
  Search,
  Filter,
  ShieldAlert
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend 
} from 'recharts';
import { useFarm } from '../../context/FarmContext';
import { Fertilizer, FertilizerCategory, ApplicationMethod } from '../../types';
import { Badge } from '../common/Badge';
import { Modal } from '../common/Modal';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { EmptyState } from '../common/EmptyState';

const CATEGORIES: { id: FertilizerCategory; label: string }[] = [
  { id: 'organic', label: 'Organic Compost & Pellets' },
  { id: 'chemical', label: 'Chemical / Synthetic NPK' },
  { id: 'micronutrient', label: 'Micronutrients & Chelate' },
  { id: 'bio', label: 'Bio-Tonic / Bio-Stimulant' },
  { id: 'pesticide', label: 'Crop Protection & Fungicide' }
];

const METHODS: ApplicationMethod[] = [
  'broadcasting',
  'drip/fertigation',
  'foliar spray',
  'soil injection',
  'manual'
];

export const FertilizerModule: React.FC = () => {
  const { 
    fertilizers, 
    lands, 
    crops, 
    workers, 
    addFertilizer, 
    updateFertilizer, 
    deleteFertilizer, 
    formatCurrency 
  } = useFarm();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedField, setSelectedField] = useState<string>('all');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFert, setEditingFert] = useState<Fertilizer | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [category, setCategory] = useState<FertilizerCategory>('organic');
  const [quantity, setQuantity] = useState<number>(100);
  const [unit, setUnit] = useState<'kg' | 'bags' | 'liters' | 'tons'>('kg');
  const [cost, setCost] = useState<number>(350);
  const [dateApplied, setDateApplied] = useState(new Date().toISOString().split('T')[0]);
  const [fieldId, setFieldId] = useState('');
  const [cropId, setCropId] = useState('');
  const [applicationMethod, setApplicationMethod] = useState<ApplicationMethod>('broadcasting');
  const [nextApplicationDate, setNextApplicationDate] = useState('');
  const [appliedBy, setAppliedBy] = useState('');
  const [notes, setNotes] = useState('');

  const openAddModal = () => {
    setEditingFert(null);
    setName('');
    setCategory('organic');
    setQuantity(50);
    setUnit('kg');
    setCost(280);
    setDateApplied(new Date().toISOString().split('T')[0]);
    setFieldId(lands[0]?.id || '');
    setCropId('');
    setApplicationMethod('broadcasting');
    
    const d = new Date();
    d.setDate(d.getDate() + 21);
    setNextApplicationDate(d.toISOString().split('T')[0]);
    
    setAppliedBy(workers[0]?.name || '');
    setNotes('');
    setIsModalOpen(true);
  };

  const openEditModal = (fert: Fertilizer) => {
    setEditingFert(fert);
    setName(fert.name);
    setCategory(fert.category);
    setQuantity(fert.quantity);
    setUnit(fert.unit);
    setCost(fert.cost);
    setDateApplied(fert.dateApplied);
    setFieldId(fert.fieldId);
    setCropId(fert.cropId || '');
    setApplicationMethod(fert.applicationMethod);
    setNextApplicationDate(fert.nextApplicationDate || '');
    setAppliedBy(fert.appliedBy || '');
    setNotes(fert.notes || '');
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !fieldId || !dateApplied) return;

    if (editingFert) {
      updateFertilizer(editingFert.id, {
        name,
        category,
        quantity: Number(quantity),
        unit,
        cost: Number(cost),
        dateApplied,
        fieldId,
        cropId: cropId || undefined,
        applicationMethod,
        nextApplicationDate: nextApplicationDate || undefined,
        appliedBy: appliedBy || undefined,
        notes
      });
    } else {
      addFertilizer({
        name,
        category,
        quantity: Number(quantity),
        unit,
        cost: Number(cost),
        dateApplied,
        fieldId,
        cropId: cropId || undefined,
        applicationMethod,
        nextApplicationDate: nextApplicationDate || undefined,
        appliedBy: appliedBy || undefined,
        notes
      });
    }
    setIsModalOpen(false);
  };

  // Filtered applications
  const filteredFertilizers = fertilizers.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (f.appliedBy || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'all' || f.category === selectedCategory;
    const matchesField = selectedField === 'all' || f.fieldId === selectedField;
    return matchesSearch && matchesCat && matchesField;
  });

  // Calculate upcoming reminders
  const todayStr = new Date().toISOString().split('T')[0];
  const upcomingReminders = fertilizers
    .filter(f => f.nextApplicationDate)
    .sort((a, b) => (a.nextApplicationDate || '').localeCompare(b.nextApplicationDate || ''));

  // Aggregated data for usage trends
  const trendData = [
    { month: 'Apr', Quantity_Kg: 1250, Spend: 1850 },
    { month: 'May', Quantity_Kg: 400, Spend: 620 },
    { month: 'Jun', Quantity_Kg: 350, Spend: 520 },
    { month: 'Jul', Quantity_Kg: 200, Spend: 580 },
    { month: 'Aug', Quantity_Kg: 600, Spend: 950 },
  ];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-emerald-600" />
            Fertilizer & Plant Nutrition Records
          </h2>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            Log NPK treatments, foliar sprays, organic compost, and set reminder alerts
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Log Application</span>
        </button>
      </div>

      {/* Reminder Alerts Bar */}
      {upcomingReminders.length > 0 && (
        <div className="p-4 rounded-2xl bg-purple-50/70 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-900">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-900 dark:text-purple-300 flex items-center gap-2">
              <Clock className="w-4 h-4 text-purple-600" />
              Upcoming Scheduled Spray & Nutrition Reminders
            </span>
            <span className="text-xs font-semibold text-purple-700 dark:text-purple-400">
              {upcomingReminders.length} Active Reminders
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {upcomingReminders.slice(0, 3).map(item => {
              const field = lands.find(l => l.id === item.fieldId);
              const isOverdue = (item.nextApplicationDate || '') <= todayStr;
              return (
                <div 
                  key={item.id}
                  className="p-3 rounded-xl bg-white dark:bg-stone-900 border border-purple-100 dark:border-purple-900 shadow-2xs flex items-start justify-between gap-2"
                >
                  <div>
                    <p className="text-xs font-bold text-stone-900 dark:text-stone-100">{item.name}</p>
                    <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5">
                      Plot: {field?.name || 'Field'} • {item.applicationMethod}
                    </p>
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        isOverdue 
                          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300' 
                          : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      }`}>
                        {isOverdue ? 'Due Today / Overdue' : `Due: ${item.nextApplicationDate}`}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Usage Trends Chart */}
      <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100">
              Application & Nutrition Expenditure Trends
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Monthly quantity applied vs treatment investment
            </p>
          </div>
        </div>

        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#888888" />
              <YAxis tick={{ fontSize: 12 }} stroke="#888888" />
              <Tooltip 
                formatter={(val: any, name: any) => [name === 'Spend' ? formatCurrency(Number(val)) : `${val} kg`, name]}
                contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }}
              />
              <Legend iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="Quantity_Kg" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Quantity (kg/L)" />
              <Bar dataKey="Spend" fill="#10b981" radius={[4, 4, 0, 0]} name="Cost ($)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search treatment, chemical, or operator..."
            className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-3 py-2 text-xs bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
        >
          <option value="all">All Fertilizer Categories</option>
          {CATEGORIES.map(c => (
            <option key={c.id} value={c.id}>{c.label}</option>
          ))}
        </select>

        <select
          value={selectedField}
          onChange={(e) => setSelectedField(e.target.value)}
          className="px-3 py-2 text-xs bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
        >
          <option value="all">All Fields</option>
          {lands.map(l => (
            <option key={l.id} value={l.id}>{l.name}</option>
          ))}
        </select>
      </div>

      {/* List Table */}
      {filteredFertilizers.length === 0 ? (
        <EmptyState
          icon={FlaskConical}
          title="No fertilizer records found"
          description="Log fertilizer and bio-spray applications to track soil nutrients and calculate input costs."
          actionLabel="Log Application"
          onAction={openAddModal}
        />
      ) : (
        <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200/90 dark:border-stone-800 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-stone-50 dark:bg-stone-850/70 text-stone-500 dark:text-stone-400 text-[11px] uppercase font-semibold border-b border-stone-200 dark:border-stone-800">
                <tr>
                  <th className="px-4 py-3">Date Applied</th>
                  <th className="px-4 py-3">Product / Fertilizer</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Quantity & Method</th>
                  <th className="px-4 py-3">Field & Crop</th>
                  <th className="px-4 py-3">Next Reminder</th>
                  <th className="px-4 py-3 text-right">Cost</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                {filteredFertilizers.map(fert => {
                  const field = lands.find(l => l.id === fert.fieldId);
                  const crop = crops.find(c => c.id === fert.cropId);

                  return (
                    <tr key={fert.id} className="hover:bg-stone-50/70 dark:hover:bg-stone-800/40 transition-colors">
                      <td className="px-4 py-3 font-mono text-xs text-stone-600 dark:text-stone-400 whitespace-nowrap">
                        {fert.dateApplied}
                      </td>

                      <td className="px-4 py-3">
                        <p className="font-bold text-stone-900 dark:text-stone-100">{fert.name}</p>
                        {fert.appliedBy && (
                          <p className="text-[11px] text-stone-400">By: {fert.appliedBy}</p>
                        )}
                      </td>

                      <td className="px-4 py-3 whitespace-nowrap">
                        <Badge variant={fert.category === 'organic' ? 'green' : fert.category === 'chemical' ? 'purple' : 'amber'}>
                          {fert.category.toUpperCase()}
                        </Badge>
                      </td>

                      <td className="px-4 py-3 text-xs whitespace-nowrap">
                        <p className="font-semibold text-stone-800 dark:text-stone-200">
                          {fert.quantity} {fert.unit}
                        </p>
                        <p className="text-[11px] text-stone-400 capitalize">{fert.applicationMethod}</p>
                      </td>

                      <td className="px-4 py-3 text-xs text-stone-500 dark:text-stone-400 whitespace-nowrap">
                        <span className="font-medium text-stone-800 dark:text-stone-200">
                          {field?.name || 'Field'}
                        </span>
                        {crop && <p className="text-[11px] text-emerald-600">{crop.name}</p>}
                      </td>

                      <td className="px-4 py-3 text-xs whitespace-nowrap">
                        {fert.nextApplicationDate ? (
                          <span className="font-mono text-stone-700 dark:text-stone-300">
                            {fert.nextApplicationDate}
                          </span>
                        ) : (
                          <span className="text-stone-400">—</span>
                        )}
                      </td>

                      <td className="px-4 py-3 text-right font-bold text-stone-900 dark:text-stone-100 whitespace-nowrap">
                        {formatCurrency(fert.cost)}
                      </td>

                      <td className="px-4 py-3 text-center whitespace-nowrap">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            onClick={() => openEditModal(fert)}
                            className="p-1.5 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setDeleteTargetId(fert.id)}
                            className="p-1.5 text-stone-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add / Edit Fertilizer Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingFert ? "Edit Application Record" : "Log Fertilizer / Chemical Treatment"}
        subtitle="Record quantity, method, cost, and next scheduled application date"
        maxWidth="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Product / Formula Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Organic NPK 10-10-10 Pellet"
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as FertilizerCategory)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              >
                {CATEGORIES.map(c => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Quantity</label>
              <input
                type="number"
                step="0.1"
                min="0.1"
                value={quantity}
                onChange={(e) => setQuantity(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Unit</label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value as any)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              >
                <option value="kg">kg</option>
                <option value="liters">Liters</option>
                <option value="bags">Bags</option>
                <option value="tons">Tons</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Cost ($)</label>
              <input
                type="number"
                min="0"
                value={cost}
                onChange={(e) => setCost(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Application Method</label>
              <select
                value={applicationMethod}
                onChange={(e) => setApplicationMethod(e.target.value as ApplicationMethod)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              >
                {METHODS.map(m => (
                  <option key={m} value={m}>{m.toUpperCase()}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Date Applied</label>
              <input
                type="date"
                value={dateApplied}
                onChange={(e) => setDateApplied(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Target Field Plot</label>
              <select
                value={fieldId}
                onChange={(e) => setFieldId(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                required
              >
                {lands.map(l => (
                  <option key={l.id} value={l.id}>{l.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Next Application Reminder</label>
              <input
                type="date"
                value={nextApplicationDate}
                onChange={(e) => setNextApplicationDate(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Applied by (Worker / Operator)</label>
            <input
              type="text"
              value={appliedBy}
              onChange={(e) => setAppliedBy(e.target.value)}
              placeholder="e.g. Mateo Ortiz"
              className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Notes & Soil Observations</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              placeholder="e.g. Applied before heavy watering run"
              className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100 resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-stone-100 dark:border-stone-800">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 text-sm font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 rounded-xl shadow-xs transition-colors"
            >
              {editingFert ? "Update Record" : "Save Record"}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteTargetId}
        onClose={() => setDeleteTargetId(null)}
        onConfirm={() => {
          if (deleteTargetId) deleteFertilizer(deleteTargetId);
        }}
        title="Delete Fertilizer Record"
        message="Are you sure you want to remove this fertilizer log entry?"
      />

    </div>
  );
};
