import React, { useState } from 'react';
import { 
  Map, 
  Plus, 
  MapPin, 
  Layers, 
  Edit3, 
  Trash2, 
  Sprout, 
  History, 
  ShieldCheck, 
  DollarSign,
  Compass
} from 'lucide-react';
import { useFarm } from '../../context/FarmContext';
import { Land, SoilType, OwnershipStatus } from '../../types';
import { Badge } from '../common/Badge';
import { Modal } from '../common/Modal';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { EmptyState } from '../common/EmptyState';

const SOIL_TYPES: SoilType[] = [
  'Loam',
  'Clay',
  'Sandy',
  'Silt',
  'Peat',
  'Chalky',
  'Black Soil',
  'Red Soil',
  'Alluvial'
];

export const LandModule: React.FC = () => {
  const { 
    lands, 
    crops, 
    addLand, 
    updateLand, 
    deleteLand, 
    userProfile, 
    formatCurrency, 
    setActiveTab 
  } = useFarm();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLand, setEditingLand] = useState<Land | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [selectedLandForHistory, setSelectedLandForHistory] = useState<Land | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [sizeInAcres, setSizeInAcres] = useState<number>(25);
  const [soilType, setSoilType] = useState<SoilType>('Loam');
  const [ownershipStatus, setOwnershipStatus] = useState<OwnershipStatus>('owned');
  const [leaseCostPerYear, setLeaseCostPerYear] = useState<number>(0);
  const [coordinates, setCoordinates] = useState('');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState<'active' | 'fallow' | 'preparing'>('active');

  const openAddModal = () => {
    setEditingLand(null);
    setName('');
    setSizeInAcres(20);
    setSoilType('Loam');
    setOwnershipStatus('owned');
    setLeaseCostPerYear(0);
    setCoordinates('');
    setNotes('');
    setStatus('active');
    setIsModalOpen(true);
  };

  const openEditModal = (land: Land) => {
    setEditingLand(land);
    setName(land.name);
    setSizeInAcres(land.sizeInAcres);
    setSoilType(land.soilType);
    setOwnershipStatus(land.ownershipStatus);
    setLeaseCostPerYear(land.leaseCostPerYear || 0);
    setCoordinates(land.coordinates || '');
    setNotes(land.notes || '');
    setStatus(land.status);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || sizeInAcres <= 0) return;

    if (editingLand) {
      updateLand(editingLand.id, {
        name,
        sizeInAcres: Number(sizeInAcres),
        soilType,
        ownershipStatus,
        leaseCostPerYear: ownershipStatus === 'leased' ? Number(leaseCostPerYear) : undefined,
        coordinates,
        notes,
        status
      });
    } else {
      addLand({
        name,
        sizeInAcres: Number(sizeInAcres),
        soilType,
        ownershipStatus,
        leaseCostPerYear: ownershipStatus === 'leased' ? Number(leaseCostPerYear) : undefined,
        coordinates,
        notes,
        status,
        colorTag: '#10b981'
      });
    }
    setIsModalOpen(false);
  };

  // Calculations
  const totalArea = lands.reduce((acc, l) => acc + (Number(l.sizeInAcres) || 0), 0);
  const ownedArea = lands.filter(l => l.ownershipStatus === 'owned').reduce((acc, l) => acc + (Number(l.sizeInAcres) || 0), 0);
  const leasedArea = totalArea - ownedArea;

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <Map className="w-5 h-5 text-emerald-600" />
            Land & Field Management
          </h2>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            Manage farm plots, soil types, acreage boundaries, and historical crop rotations
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Land Plot</span>
        </button>
      </div>

      {/* Summary Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">Total Farm Area</p>
          <p className="text-2xl font-bold text-stone-900 dark:text-stone-100 mt-1">
            {totalArea.toFixed(1)} <span className="text-sm font-normal text-stone-500">{userProfile.areaUnit}</span>
          </p>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">{lands.length} registered plots</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">Owned vs Leased</p>
          <div className="flex items-baseline gap-2 mt-1">
            <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              {ownedArea.toFixed(1)} <span className="text-xs text-stone-500 font-normal">owned</span>
            </p>
            <span className="text-stone-300 dark:text-stone-700">•</span>
            <p className="text-lg font-semibold text-amber-600 dark:text-amber-400">
              {leasedArea.toFixed(1)} <span className="text-xs text-stone-500 font-normal">leased</span>
            </p>
          </div>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
            {Math.round((ownedArea / (totalArea || 1)) * 100)}% proprietary land
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">Planted Utilization</p>
          <p className="text-2xl font-bold text-stone-900 dark:text-stone-100 mt-1">
            {crops.filter(c => c.status === 'growing').reduce((acc, c) => acc + c.area, 0).toFixed(1)} <span className="text-sm font-normal text-stone-500">{userProfile.areaUnit} active</span>
          </p>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
            {crops.filter(c => c.status === 'growing').length} active standing crops
          </p>
        </div>
      </div>

      {/* Field Grid */}
      {lands.length === 0 ? (
        <EmptyState
          icon={Map}
          title="No land plots registered"
          description="Register your first field plot to begin assigning crops and managing soil health."
          actionLabel="Add Field Plot"
          onAction={openAddModal}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {lands.map(land => {
            const activeCrop = crops.find(c => c.fieldId === land.id && c.status === 'growing');
            const historicalCrops = crops.filter(c => c.fieldId === land.id);

            return (
              <div
                key={land.id}
                className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 hover:border-emerald-500/40 shadow-xs transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">
                        {land.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                        <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                          {land.sizeInAcres} {userProfile.areaUnit}
                        </span>
                        <span>•</span>
                        <span className="capitalize">{land.soilType} Soil</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Badge variant={land.ownershipStatus === 'owned' ? 'green' : 'amber'}>
                        {land.ownershipStatus.toUpperCase()}
                      </Badge>
                      <Badge variant={land.status === 'active' ? 'emerald' : 'stone'}>
                        {land.status.toUpperCase()}
                      </Badge>
                    </div>
                  </div>

                  {/* Active Crop Planted banner */}
                  <div className="mt-3 p-3 rounded-xl bg-stone-50 dark:bg-stone-850 border border-stone-200/60 dark:border-stone-800">
                    <div className="text-[11px] uppercase font-bold text-stone-400 mb-1 flex items-center justify-between">
                      <span>Currently Planted:</span>
                      {activeCrop && (
                        <button
                          onClick={() => setActiveTab('crops')}
                          className="text-emerald-600 hover:underline font-semibold"
                        >
                          View Crop
                        </button>
                      )}
                    </div>

                    {activeCrop ? (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Sprout className="w-4 h-4 text-emerald-600" />
                          <span className="text-xs font-bold text-stone-900 dark:text-stone-100">
                            {activeCrop.name} ({activeCrop.variety})
                          </span>
                        </div>
                        <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                          {activeCrop.area} {userProfile.areaUnit} ({activeCrop.growthStage})
                        </span>
                      </div>
                    ) : (
                      <div className="text-xs text-stone-500 dark:text-stone-400 flex items-center justify-between">
                        <span>No standing crop currently (Fallow / Available)</span>
                        <button
                          onClick={() => setActiveTab('crops')}
                          className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400"
                        >
                          + Plant Crop
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Coordinates & Lease Info */}
                  <div className="mt-3 space-y-1 text-xs text-stone-500 dark:text-stone-400">
                    {land.coordinates && (
                      <div className="flex items-center gap-1.5">
                        <Compass className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                        <span className="font-mono text-[11px]">{land.coordinates}</span>
                      </div>
                    )}
                    {land.ownershipStatus === 'leased' && land.leaseCostPerYear && (
                      <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-300">
                        <DollarSign className="w-3.5 h-3.5 shrink-0" />
                        <span>Annual Lease Cost: {formatCurrency(land.leaseCostPerYear)}</span>
                      </div>
                    )}
                    {land.notes && (
                      <p className="text-xs text-stone-500 dark:text-stone-400 pt-1 line-clamp-2">
                        {land.notes}
                      </p>
                    )}
                  </div>
                </div>

                {/* Plot Footer Actions */}
                <div className="mt-4 pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedLandForHistory(land)}
                    className="flex items-center gap-1 text-xs font-semibold text-stone-600 dark:text-stone-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  >
                    <History className="w-3.5 h-3.5" />
                    <span>Rotation History ({historicalCrops.length})</span>
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEditModal(land)}
                      className="p-1.5 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-lg transition-colors"
                      title="Edit field plot"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleteTargetId(land.id)}
                      className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors"
                      title="Delete field plot"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Land Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingLand ? "Edit Land Plot" : "Add New Land Plot"}
        subtitle="Register field acreage, soil characteristics, and tenure status"
        maxWidth="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Field / Plot Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. North Meadow Plot A"
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                Size ({userProfile.areaUnit})
              </label>
              <input
                type="number"
                step="0.1"
                min="0.1"
                value={sizeInAcres}
                onChange={(e) => setSizeInAcres(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Soil Type</label>
              <select
                value={soilType}
                onChange={(e) => setSoilType(e.target.value as SoilType)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              >
                {SOIL_TYPES.map(type => (
                  <option key={type} value={type}>{type} Soil</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Ownership Status</label>
              <select
                value={ownershipStatus}
                onChange={(e) => setOwnershipStatus(e.target.value as OwnershipStatus)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              >
                <option value="owned">Owned (Proprietary)</option>
                <option value="leased">Leased</option>
              </select>
            </div>
          </div>

          {ownershipStatus === 'leased' && (
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                Annual Lease Cost ({userProfile.currencySymbol})
              </label>
              <input
                type="number"
                min="0"
                value={leaseCostPerYear}
                onChange={(e) => setLeaseCostPerYear(parseFloat(e.target.value) || 0)}
                placeholder="e.g. 5000"
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">GPS Coordinates / Location Pin</label>
            <input
              type="text"
              value={coordinates}
              onChange={(e) => setCoordinates(e.target.value)}
              placeholder="e.g. 44.9429° N, 123.0351° W"
              className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Field Notes / Drainage & Irrigation Access</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              placeholder="e.g. High organic matter, adjacent to canal gate #2"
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
              {editingLand ? "Update Plot" : "Add Plot"}
            </button>
          </div>
        </form>
      </Modal>

      {/* Historical Rotation Modal */}
      {selectedLandForHistory && (
        <Modal
          isOpen={!!selectedLandForHistory}
          onClose={() => setSelectedLandForHistory(null)}
          title={`Crop Rotation History: ${selectedLandForHistory.name}`}
          subtitle={`${selectedLandForHistory.sizeInAcres} ${userProfile.areaUnit} • ${selectedLandForHistory.soilType} Soil`}
          maxWidth="lg"
        >
          <div className="space-y-3">
            {crops.filter(c => c.fieldId === selectedLandForHistory.id).length === 0 ? (
              <p className="text-xs text-stone-500 py-6 text-center">No crop rotation records recorded for this field yet.</p>
            ) : (
              crops
                .filter(c => c.fieldId === selectedLandForHistory.id)
                .map(crop => (
                  <div
                    key={crop.id}
                    className="p-3.5 rounded-xl border border-stone-100 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-850/50 flex items-center justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-stone-900 dark:text-stone-100">
                          {crop.name}
                        </span>
                        <Badge variant={crop.status === 'harvested' ? 'purple' : crop.status === 'growing' ? 'green' : 'amber'}>
                          {crop.status.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                        Variety: {crop.variety || 'Standard'} • Area: {crop.area} {userProfile.areaUnit}
                      </p>
                      <p className="text-[11px] text-stone-400 mt-0.5">
                        Sown: {crop.sowingDate} • Harvest: {crop.actualHarvestDate || crop.expectedHarvestDate}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 block">
                        {crop.expectedYieldQuantity} {crop.expectedYieldUnit}
                      </span>
                      <span className="text-[11px] text-stone-500">
                        {formatCurrency(crop.estimatedRevenue || 0)}
                      </span>
                    </div>
                  </div>
                ))
            )}
          </div>
        </Modal>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteTargetId}
        onClose={() => setDeleteTargetId(null)}
        onConfirm={() => {
          if (deleteTargetId) deleteLand(deleteTargetId);
        }}
        title="Delete Field Plot"
        message="Are you sure you want to delete this land plot? Any crops assigned to this field will remain in the database."
      />

    </div>
  );
};
