import React, { useState } from 'react';
import { 
  Sprout, 
  Plus, 
  Calendar, 
  MapPin, 
  TrendingUp, 
  Edit3, 
  Trash2, 
  CheckCircle2, 
  Search, 
  Filter, 
  Clock,
  Layers,
  ArrowRight
} from 'lucide-react';
import { useFarm } from '../../context/FarmContext';
import { Crop, CropStatus, GrowthStage, YieldUnit } from '../../types';
import { Badge } from '../common/Badge';
import { Modal } from '../common/Modal';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { EmptyState } from '../common/EmptyState';

const GROWTH_STAGES: GrowthStage[] = [
  'Germination',
  'Vegetative',
  'Flowering',
  'Ripening',
  'Ready for Harvest'
];

interface CropModuleProps {
  onOpenHarvestModalWithCrop?: (crop: Crop) => void;
}

export const CropModule: React.FC<CropModuleProps> = ({ onOpenHarvestModalWithCrop }) => {
  const { 
    crops, 
    lands, 
    addCrop, 
    updateCrop, 
    deleteCrop, 
    userProfile, 
    formatCurrency,
    setActiveTab
  } = useFarm();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [fieldFilter, setFieldFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'cards' | 'timeline'>('cards');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCrop, setEditingCrop] = useState<Crop | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [variety, setVariety] = useState('');
  const [fieldId, setFieldId] = useState('');
  const [sowingDate, setSowingDate] = useState('');
  const [expectedHarvestDate, setExpectedHarvestDate] = useState('');
  const [area, setArea] = useState<number>(10);
  const [status, setStatus] = useState<CropStatus>('growing');
  const [growthStage, setGrowthStage] = useState<GrowthStage>('Vegetative');
  const [expectedYieldQuantity, setExpectedYieldQuantity] = useState<number>(20);
  const [expectedYieldUnit, setExpectedYieldUnit] = useState<YieldUnit>('tons');
  const [estimatedRevenue, setEstimatedRevenue] = useState<number>(15000);
  const [notes, setNotes] = useState('');

  const openAddModal = () => {
    setEditingCrop(null);
    setName('');
    setVariety('');
    setFieldId(lands[0]?.id || '');
    setSowingDate(new Date().toISOString().split('T')[0]);
    
    // Default harvest date 90 days out
    const d = new Date();
    d.setDate(d.getDate() + 90);
    setExpectedHarvestDate(d.toISOString().split('T')[0]);
    
    setArea(10);
    setStatus('growing');
    setGrowthStage('Vegetative');
    setExpectedYieldQuantity(20);
    setExpectedYieldUnit('tons');
    setEstimatedRevenue(12000);
    setNotes('');
    setIsModalOpen(true);
  };

  const openEditModal = (crop: Crop) => {
    setEditingCrop(crop);
    setName(crop.name);
    setVariety(crop.variety);
    setFieldId(crop.fieldId);
    setSowingDate(crop.sowingDate);
    setExpectedHarvestDate(crop.expectedHarvestDate);
    setArea(crop.area);
    setStatus(crop.status);
    setGrowthStage(crop.growthStage);
    setExpectedYieldQuantity(crop.expectedYieldQuantity);
    setExpectedYieldUnit(crop.expectedYieldUnit);
    setEstimatedRevenue(crop.estimatedRevenue || 0);
    setNotes(crop.notes || '');
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !fieldId || !sowingDate || !expectedHarvestDate) return;

    if (editingCrop) {
      updateCrop(editingCrop.id, {
        name,
        variety,
        fieldId,
        sowingDate,
        expectedHarvestDate,
        area: Number(area),
        status,
        growthStage,
        expectedYieldQuantity: Number(expectedYieldQuantity),
        expectedYieldUnit,
        estimatedRevenue: Number(estimatedRevenue),
        notes
      });
    } else {
      addCrop({
        name,
        variety,
        fieldId,
        sowingDate,
        expectedHarvestDate,
        area: Number(area),
        status,
        growthStage,
        expectedYieldQuantity: Number(expectedYieldQuantity),
        expectedYieldUnit,
        estimatedRevenue: Number(estimatedRevenue),
        notes
      });
    }
    setIsModalOpen(false);
  };

  // Filter crops
  const filteredCrops = crops.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.variety.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
    const matchesField = fieldFilter === 'all' || c.fieldId === fieldFilter;
    return matchesSearch && matchesStatus && matchesField;
  });

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <Sprout className="w-5 h-5 text-emerald-600" />
            Crop Management & Calendar
          </h2>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            Track plantings, growth stages, expected harvest timelines, and acreage allocation
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* View toggle */}
          <div className="flex bg-stone-100 dark:bg-stone-800 p-1 rounded-xl">
            <button
              onClick={() => setViewMode('cards')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'cards' 
                  ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 shadow-2xs' 
                  : 'text-stone-500 dark:text-stone-400'
              }`}
            >
              Cards
            </button>
            <button
              onClick={() => setViewMode('timeline')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'timeline' 
                  ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 shadow-2xs' 
                  : 'text-stone-500 dark:text-stone-400'
              }`}
            >
              Timeline / Calendar
            </button>
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Crop</span>
          </button>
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
            placeholder="Search crop or variety..."
            className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-xs bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
          >
            <option value="all">All Statuses</option>
            <option value="growing">Growing</option>
            <option value="planned">Planned</option>
            <option value="harvested">Harvested</option>
            <option value="failed">Failed</option>
          </select>

          <select
            value={fieldFilter}
            onChange={(e) => setFieldFilter(e.target.value)}
            className="px-3 py-2 text-xs bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
          >
            <option value="all">All Land Plots</option>
            {lands.map(l => (
              <option key={l.id} value={l.id}>{l.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Empty State Check */}
      {filteredCrops.length === 0 ? (
        <EmptyState
          icon={Sprout}
          title="No crops found"
          description="Start logging your planted crops, seed varieties, and harvest projections."
          actionLabel="Add First Crop"
          onAction={openAddModal}
        />
      ) : viewMode === 'cards' ? (
        /* Card Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCrops.map(crop => {
            const field = lands.find(l => l.id === crop.fieldId);
            
            // Calculate progress percentage from sowing date to harvest date
            const sowTime = new Date(crop.sowingDate).getTime();
            const harvTime = new Date(crop.expectedHarvestDate).getTime();
            const nowTime = new Date().getTime();
            const totalDays = Math.max(1, (harvTime - sowTime) / (1000 * 60 * 60 * 24));
            const passedDays = Math.max(0, (nowTime - sowTime) / (1000 * 60 * 60 * 24));
            const progressPercent = Math.min(100, Math.max(0, Math.round((passedDays / totalDays) * 100)));

            return (
              <div
                key={crop.id}
                className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 hover:border-emerald-500/40 shadow-xs transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">
                        {crop.name}
                      </h3>
                      <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                        Variety: {crop.variety || 'Standard'}
                      </p>
                    </div>

                    <Badge
                      variant={
                        crop.status === 'growing' ? 'green' :
                        crop.status === 'harvested' ? 'purple' :
                        crop.status === 'planned' ? 'amber' : 'red'
                      }
                    >
                      {crop.status.toUpperCase()}
                    </Badge>
                  </div>

                  {/* Growth stage step badge */}
                  <div className="mt-3 p-2.5 rounded-xl bg-stone-50 dark:bg-stone-850 border border-stone-200/60 dark:border-stone-800 space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-stone-500 dark:text-stone-400">Growth Stage:</span>
                      <span className="text-emerald-700 dark:text-emerald-300">{crop.growthStage}</span>
                    </div>
                    
                    {/* Growth Progress Bar */}
                    <div className="w-full bg-stone-200 dark:bg-stone-700 h-2 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all ${
                          crop.status === 'harvested' ? 'bg-purple-600' : 'bg-emerald-600'
                        }`} 
                        style={{ width: `${crop.status === 'harvested' ? 100 : progressPercent}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-stone-500 dark:text-stone-400">
                      <span>Sown: {crop.sowingDate}</span>
                      <span>Harvest: {crop.expectedHarvestDate}</span>
                    </div>
                  </div>

                  {/* Field & Yield Info */}
                  <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-stone-400 block text-[10px] uppercase font-medium">Assigned Field</span>
                      <span className="font-semibold text-stone-800 dark:text-stone-200 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">{field?.name || 'Unassigned'}</span>
                      </span>
                    </div>

                    <div>
                      <span className="text-stone-400 block text-[10px] uppercase font-medium">Area Planted</span>
                      <span className="font-semibold text-stone-800 dark:text-stone-200 block mt-0.5">
                        {crop.area} {userProfile.areaUnit}
                      </span>
                    </div>

                    <div>
                      <span className="text-stone-400 block text-[10px] uppercase font-medium">Expected Yield</span>
                      <span className="font-semibold text-stone-800 dark:text-stone-200 block mt-0.5">
                        {crop.expectedYieldQuantity} {crop.expectedYieldUnit}
                      </span>
                    </div>

                    <div>
                      <span className="text-stone-400 block text-[10px] uppercase font-medium">Est. Revenue</span>
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400 block mt-0.5">
                        {formatCurrency(crop.estimatedRevenue || 0)}
                      </span>
                    </div>
                  </div>

                  {crop.notes && (
                    <p className="mt-3 text-xs text-stone-500 dark:text-stone-400 bg-stone-50/60 dark:bg-stone-800/40 p-2 rounded-lg italic">
                      "{crop.notes}"
                    </p>
                  )}
                </div>

                {/* Card Actions */}
                <div className="mt-5 pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEditModal(crop)}
                      className="p-1.5 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-lg transition-colors"
                      title="Edit crop details"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleteTargetId(crop.id)}
                      className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors"
                      title="Delete crop entry"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {crop.status === 'growing' && (
                    <button
                      onClick={() => {
                        if (onOpenHarvestModalWithCrop) {
                          onOpenHarvestModalWithCrop(crop);
                        } else {
                          setActiveTab('harvest');
                        }
                      }}
                      className="flex items-center gap-1 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:hover:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 text-xs font-semibold rounded-lg transition-colors"
                    >
                      <span>Harvest</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Timeline / Gantt Calendar View */
        <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-stone-100 dark:border-stone-800">
            <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-emerald-600" />
              Sowing → Harvest Timeline Overview
            </h3>
            <span className="text-xs text-stone-400">Active Crop Cycles</span>
          </div>

          <div className="space-y-4">
            {filteredCrops.map(crop => {
              const field = lands.find(l => l.id === crop.fieldId);
              return (
                <div key={crop.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-stone-900 dark:text-stone-100">
                      {crop.name} ({field?.name || 'Field'})
                    </span>
                    <span className="text-stone-500 dark:text-stone-400">
                      {crop.sowingDate} ➔ {crop.expectedHarvestDate}
                    </span>
                  </div>

                  <div className="relative h-6 bg-stone-100 dark:bg-stone-800 rounded-lg overflow-hidden flex items-center px-3">
                    <div 
                      className={`h-full absolute left-0 top-0 rounded-lg ${
                        crop.status === 'harvested' ? 'bg-purple-500' : 'bg-emerald-500'
                      } opacity-80`}
                      style={{ width: '80%' }}
                    />
                    <span className="relative z-10 text-[11px] font-semibold text-white drop-shadow-xs truncate">
                      {crop.growthStage} • {crop.area} {userProfile.areaUnit} • Est. {crop.expectedYieldQuantity} {crop.expectedYieldUnit}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Add / Edit Crop Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingCrop ? "Edit Crop Record" : "Add New Crop Planting"}
        subtitle="Specify variety, sowing date, assigned field, and yield forecast"
        maxWidth="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Crop Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Sweet Corn"
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Variety / Cultivar</label>
              <input
                type="text"
                value={variety}
                onChange={(e) => setVariety(e.target.value)}
                placeholder="e.g. Hybrid SuperSweet"
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Assigned Field Plot</label>
              <select
                value={fieldId}
                onChange={(e) => setFieldId(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                required
              >
                <option value="" disabled>Select a field</option>
                {lands.map(l => (
                  <option key={l.id} value={l.id}>{l.name} ({l.sizeInAcres} ac)</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                Area Planted ({userProfile.areaUnit})
              </label>
              <input
                type="number"
                step="0.1"
                min="0.1"
                value={area}
                onChange={(e) => setArea(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Sowing Date</label>
              <input
                type="date"
                value={sowingDate}
                onChange={(e) => setSowingDate(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Expected Harvest Date</label>
              <input
                type="date"
                value={expectedHarvestDate}
                onChange={(e) => setExpectedHarvestDate(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Crop Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as CropStatus)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              >
                <option value="growing">Growing</option>
                <option value="planned">Planned</option>
                <option value="harvested">Harvested</option>
                <option value="failed">Failed</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Current Growth Stage</label>
              <select
                value={growthStage}
                onChange={(e) => setGrowthStage(e.target.value as GrowthStage)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              >
                {GROWTH_STAGES.map(stage => (
                  <option key={stage} value={stage}>{stage}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Expected Yield Qty</label>
              <input
                type="number"
                step="0.1"
                min="0"
                value={expectedYieldQuantity}
                onChange={(e) => setExpectedYieldQuantity(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Unit</label>
              <select
                value={expectedYieldUnit}
                onChange={(e) => setExpectedYieldUnit(e.target.value as YieldUnit)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              >
                <option value="tons">Tons</option>
                <option value="kg">Kg</option>
                <option value="quintals">Quintals</option>
                <option value="bushels">Bushels</option>
                <option value="crates">Crates</option>
                <option value="bags">Bags</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                Est. Revenue ({userProfile.currencySymbol})
              </label>
              <input
                type="number"
                min="0"
                value={estimatedRevenue}
                onChange={(e) => setEstimatedRevenue(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Field Notes / Observations</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              placeholder="e.g. Pre-treated seeds with fungicide, good germination rate."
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
              {editingCrop ? "Update Crop" : "Add Crop"}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteTargetId}
        onClose={() => setDeleteTargetId(null)}
        onConfirm={() => {
          if (deleteTargetId) deleteCrop(deleteTargetId);
        }}
        title="Delete Crop Entry"
        message="Are you sure you want to remove this crop record? Historical logs associated with this crop will be kept."
      />

    </div>
  );
};
