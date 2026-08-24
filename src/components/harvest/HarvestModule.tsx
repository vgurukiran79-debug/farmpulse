import React, { useState } from 'react';
import { 
  Tractor, 
  Plus, 
  Search, 
  TrendingUp, 
  DollarSign, 
  Edit3, 
  Trash2, 
  CheckCircle2, 
  Package, 
  Award,
  Building2,
  Scale
} from 'lucide-react';
import { useFarm } from '../../context/FarmContext';
import { Harvest, QualityGrade, YieldUnit } from '../../types';
import { Badge } from '../common/Badge';
import { Modal } from '../common/Modal';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { EmptyState } from '../common/EmptyState';

const GRADES: QualityGrade[] = [
  'Grade A / Premium',
  'Grade B / Standard',
  'Grade C / Processing',
  'Export Quality'
];

export const HarvestModule: React.FC = () => {
  const { 
    harvests, 
    crops, 
    lands, 
    addHarvest, 
    updateHarvest, 
    deleteHarvest, 
    formatCurrency 
  } = useFarm();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCrop, setSelectedCrop] = useState<string>('all');
  const [gradeFilter, setGradeFilter] = useState<string>('all');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingHarvest, setEditingHarvest] = useState<Harvest | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  // Form State
  const [cropId, setCropId] = useState('');
  const [harvestDate, setHarvestDate] = useState(new Date().toISOString().split('T')[0]);
  const [quantityHarvested, setQuantityHarvested] = useState<number>(20);
  const [unit, setUnit] = useState<YieldUnit>('tons');
  const [qualityGrade, setQualityGrade] = useState<QualityGrade>('Grade A / Premium');
  const [storageLocation, setStorageLocation] = useState('On-Farm Warehouse');
  
  // Sales State
  const [quantitySold, setQuantitySold] = useState<number>(20);
  const [pricePerUnit, setPricePerUnit] = useState<number>(650);
  const [buyerName, setBuyerName] = useState('AgriGlobal Wholesalers');
  const [paymentStatus, setPaymentStatus] = useState<'received' | 'pending' | 'partial'>('received');
  const [notes, setNotes] = useState('');

  const totalHarvestRevenue = quantitySold * pricePerUnit;

  const openAddModal = () => {
    setEditingHarvest(null);
    setCropId(crops[0]?.id || '');
    setHarvestDate(new Date().toISOString().split('T')[0]);
    setQuantityHarvested(15);
    setUnit('tons');
    setQualityGrade('Grade A / Premium');
    setStorageLocation('On-Farm Grain Silo');
    setQuantitySold(15);
    setPricePerUnit(600);
    setBuyerName('Valley Food Distributors');
    setPaymentStatus('received');
    setNotes('');
    setIsModalOpen(true);
  };

  const openEditModal = (h: Harvest) => {
    setEditingHarvest(h);
    setCropId(h.cropId);
    setHarvestDate(h.harvestDate);
    setQuantityHarvested(h.quantityHarvested);
    setUnit(h.unit);
    setQualityGrade(h.qualityGrade);
    setStorageLocation(h.storageLocation || 'On-Farm Warehouse');
    setQuantitySold(h.quantitySold || 0);
    setPricePerUnit(h.pricePerUnit || 0);
    setBuyerName(h.buyerName || '');
    setPaymentStatus(h.paymentStatus || 'received');
    setNotes(h.notes || '');
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cropId || !harvestDate || quantityHarvested <= 0) return;

    const calcRevenue = (Number(quantitySold) || 0) * (Number(pricePerUnit) || 0);

    if (editingHarvest) {
      updateHarvest(editingHarvest.id, {
        cropId,
        harvestDate,
        quantityHarvested: Number(quantityHarvested),
        unit,
        qualityGrade,
        storageLocation,
        quantitySold: Number(quantitySold),
        pricePerUnit: Number(pricePerUnit),
        totalRevenue: calcRevenue,
        buyerName,
        paymentStatus,
        notes
      });
    } else {
      addHarvest({
        cropId,
        harvestDate,
        quantityHarvested: Number(quantityHarvested),
        unit,
        qualityGrade,
        storageLocation,
        quantitySold: Number(quantitySold),
        pricePerUnit: Number(pricePerUnit),
        totalRevenue: calcRevenue,
        buyerName,
        paymentStatus,
        notes
      });
    }
    setIsModalOpen(false);
  };

  // Filtered harvests
  const filteredHarvests = harvests.filter(h => {
    const crop = crops.find(c => c.id === h.cropId);
    const matchesSearch = (crop?.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (h.buyerName || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCrop = selectedCrop === 'all' || h.cropId === selectedCrop;
    const matchesGrade = gradeFilter === 'all' || h.qualityGrade === gradeFilter;
    return matchesSearch && matchesCrop && matchesGrade;
  });

  const totalYieldSum = harvests.reduce((acc, h) => acc + (Number(h.quantityHarvested) || 0), 0);
  const totalRevenueSum = harvests.reduce((acc, h) => acc + (Number(h.totalRevenue) || 0), 0);
  const pendingPaymentSum = harvests
    .filter(h => h.paymentStatus === 'pending')
    .reduce((acc, h) => acc + (Number(h.totalRevenue) || 0), 0);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <Tractor className="w-5 h-5 text-emerald-600" />
            Harvest & Sales Records
          </h2>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            Log crop yields, quality grading, commodity storage, and market sales revenue
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Record Harvest</span>
        </button>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">Total Crop Yield Harvested</p>
          <p className="text-2xl font-bold text-stone-900 dark:text-stone-100 mt-1">
            {totalYieldSum.toFixed(1)} <span className="text-sm font-normal text-stone-500">tons / units</span>
          </p>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
            Across {harvests.length} logged harvest sessions
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">Realized Harvest Revenue</p>
          <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
            {formatCurrency(totalRevenueSum)}
          </p>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
            Market wholesale & direct delivery sales
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">Pending Receivables</p>
          <p className="text-2xl font-bold text-amber-600 dark:text-amber-400 mt-1">
            {formatCurrency(pendingPaymentSum)}
          </p>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
            Awaiting buyer settlement / consignment
          </p>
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
            placeholder="Search crop, buyer, or market..."
            className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
          />
        </div>

        <select
          value={selectedCrop}
          onChange={(e) => setSelectedCrop(e.target.value)}
          className="px-3 py-2 text-xs bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
        >
          <option value="all">All Harvested Crops</option>
          {crops.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>

        <select
          value={gradeFilter}
          onChange={(e) => setGradeFilter(e.target.value)}
          className="px-3 py-2 text-xs bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
        >
          <option value="all">All Quality Grades</option>
          {GRADES.map(g => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
      </div>

      {/* Harvest Table List */}
      {filteredHarvests.length === 0 ? (
        <EmptyState
          icon={Tractor}
          title="No harvest logs recorded"
          description="Log completed crop harvests, recorded weights, sales prices, and revenue deposits."
          actionLabel="Record Harvest"
          onAction={openAddModal}
        />
      ) : (
        <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200/90 dark:border-stone-800 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-stone-50 dark:bg-stone-850/70 text-stone-500 dark:text-stone-400 text-[11px] uppercase font-semibold border-b border-stone-200 dark:border-stone-800">
                <tr>
                  <th className="px-4 py-3">Harvest Date</th>
                  <th className="px-4 py-3">Crop & Field</th>
                  <th className="px-4 py-3">Yield Quantity</th>
                  <th className="px-4 py-3">Quality Grade</th>
                  <th className="px-4 py-3">Buyer & Storage</th>
                  <th className="px-4 py-3">Payment</th>
                  <th className="px-4 py-3 text-right">Revenue</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                {filteredHarvests.map(harvest => {
                  const crop = crops.find(c => c.id === harvest.cropId);
                  const field = lands.find(l => l.id === crop?.fieldId);

                  return (
                    <tr key={harvest.id} className="hover:bg-stone-50/70 dark:hover:bg-stone-800/40 transition-colors">
                      <td className="px-4 py-3 font-mono text-xs text-stone-600 dark:text-stone-400 whitespace-nowrap">
                        {harvest.harvestDate}
                      </td>

                      <td className="px-4 py-3 whitespace-nowrap">
                        <p className="font-bold text-stone-900 dark:text-stone-100">
                          {crop?.name || 'Crop'}
                        </p>
                        <p className="text-[11px] text-stone-500 dark:text-stone-400">
                          {field?.name || 'Plot'} • {crop?.variety || ''}
                        </p>
                      </td>

                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="font-bold text-stone-900 dark:text-stone-100">
                          {harvest.quantityHarvested} {harvest.unit}
                        </span>
                        {harvest.quantitySold ? (
                          <p className="text-[11px] text-emerald-600 dark:text-emerald-400">
                            {harvest.quantitySold} {harvest.unit} sold
                          </p>
                        ) : null}
                      </td>

                      <td className="px-4 py-3 whitespace-nowrap">
                        <Badge variant={harvest.qualityGrade.includes('Grade A') || harvest.qualityGrade.includes('Export') ? 'green' : 'amber'}>
                          {harvest.qualityGrade}
                        </Badge>
                      </td>

                      <td className="px-4 py-3 text-xs text-stone-500 dark:text-stone-400">
                        <p className="font-medium text-stone-800 dark:text-stone-200">
                          {harvest.buyerName || 'Direct Market / Silo'}
                        </p>
                        <p className="text-[11px] text-stone-400">{harvest.storageLocation}</p>
                      </td>

                      <td className="px-4 py-3 whitespace-nowrap">
                        <Badge variant={harvest.paymentStatus === 'received' ? 'green' : 'amber'}>
                          {(harvest.paymentStatus || 'received').toUpperCase()}
                        </Badge>
                      </td>

                      <td className="px-4 py-3 text-right font-bold text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                        +{formatCurrency(harvest.totalRevenue)}
                        {harvest.pricePerUnit && (
                          <p className="text-[10px] text-stone-400 font-normal">
                            @{formatCurrency(harvest.pricePerUnit)}/{harvest.unit}
                          </p>
                        )}
                      </td>

                      <td className="px-4 py-3 text-center whitespace-nowrap">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            onClick={() => openEditModal(harvest)}
                            className="p-1.5 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setDeleteTargetId(harvest.id)}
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

      {/* Add / Edit Harvest Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingHarvest ? "Edit Harvest Record" : "Record Crop Harvest & Sales"}
        subtitle="Log collected yield, quality grade, storage location, and buyer revenue"
        maxWidth="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Crop Harvested</label>
              <select
                value={cropId}
                onChange={(e) => setCropId(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                required
              >
                {crops.map(c => (
                  <option key={c.id} value={c.id}>{c.name} ({c.variety || 'Standard'})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Harvest Date</label>
              <input
                type="date"
                value={harvestDate}
                onChange={(e) => setHarvestDate(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Yield Quantity</label>
              <input
                type="number"
                step="0.1"
                min="0.1"
                value={quantityHarvested}
                onChange={(e) => {
                  const val = parseFloat(e.target.value) || 0;
                  setQuantityHarvested(val);
                  setQuantitySold(val);
                }}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Yield Unit</label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value as YieldUnit)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              >
                <option value="tons">Tons</option>
                <option value="kg">kg</option>
                <option value="quintals">Quintals</option>
                <option value="bushels">Bushels</option>
                <option value="crates">Crates</option>
                <option value="bags">Bags</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Quality Grade</label>
              <select
                value={qualityGrade}
                onChange={(e) => setQualityGrade(e.target.value as QualityGrade)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              >
                {GRADES.map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Storage Location / Facility</label>
              <input
                type="text"
                value={storageLocation}
                onChange={(e) => setStorageLocation(e.target.value)}
                placeholder="e.g. Grain Silo #1 or Cold Storage"
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Buyer / Market Name</label>
              <input
                type="text"
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                placeholder="e.g. AgriSupply Co-Op"
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              />
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-900/40 space-y-3">
            <h4 className="text-xs font-bold text-emerald-900 dark:text-emerald-300 uppercase tracking-wider">
              Sales & Market Realization
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Qty Sold ({unit})</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  value={quantitySold}
                  onChange={(e) => setQuantitySold(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 text-sm bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Price per {unit} ($)</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={pricePerUnit}
                  onChange={(e) => setPricePerUnit(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 text-sm bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Payment Status</label>
                <select
                  value={paymentStatus}
                  onChange={(e) => setPaymentStatus(e.target.value as any)}
                  className="w-full px-3 py-2 text-sm bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                >
                  <option value="received">Received / Settled</option>
                  <option value="pending">Pending</option>
                  <option value="partial">Partial</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 text-xs">
              <span className="font-semibold text-stone-600 dark:text-stone-400">Total Calculated Revenue:</span>
              <span className="text-base font-bold text-emerald-700 dark:text-emerald-400">
                {formatCurrency(totalHarvestRevenue)}
              </span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Harvest Notes / Moisture Content</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              placeholder="e.g. Moisture tested at 14.5%, excellent test weight"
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
              {editingHarvest ? "Update Harvest" : "Save Harvest"}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteTargetId}
        onClose={() => setDeleteTargetId(null)}
        onConfirm={() => {
          if (deleteTargetId) deleteHarvest(deleteTargetId);
        }}
        title="Delete Harvest Record"
        message="Are you sure you want to delete this harvest log? Sales revenues will be subtracted from farm financial totals."
      />

    </div>
  );
};
