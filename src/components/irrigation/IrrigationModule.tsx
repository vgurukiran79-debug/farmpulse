import React, { useState } from 'react';
import { 
  Droplets, 
  Plus, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  PlayCircle, 
  SkipForward, 
  Edit3, 
  Trash2, 
  Waves,
  Gauge,
  Search,
  Filter
} from 'lucide-react';
import { useFarm } from '../../context/FarmContext';
import { Irrigation, IrrigationMethod, IrrigationStatus, WaterSource } from '../../types';
import { Badge } from '../common/Badge';
import { Modal } from '../common/Modal';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { EmptyState } from '../common/EmptyState';

const METHODS: IrrigationMethod[] = [
  'drip',
  'sprinkler',
  'flood',
  'furrow',
  'center-pivot',
  'manual'
];

const SOURCES: WaterSource[] = [
  'well',
  'canal',
  'borehole',
  'rainwater harvesting',
  'river/stream',
  'municipal'
];

export const IrrigationModule: React.FC = () => {
  const { 
    irrigations, 
    lands, 
    crops, 
    addIrrigation, 
    updateIrrigation, 
    deleteIrrigation, 
    toggleIrrigationStatus 
  } = useFarm();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [fieldFilter, setFieldFilter] = useState<string>('all');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIrrigation, setEditingIrrigation] = useState<Irrigation | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  // Form State
  const [fieldId, setFieldId] = useState('');
  const [cropId, setCropId] = useState('');
  const [method, setMethod] = useState<IrrigationMethod>('drip');
  const [waterSource, setWaterSource] = useState<WaterSource>('well');
  const [scheduledDate, setScheduledDate] = useState(new Date().toISOString().split('T')[0]);
  const [scheduledTime, setScheduledTime] = useState('06:00 AM');
  const [durationMinutes, setDurationMinutes] = useState<number>(60);
  const [waterVolumeGallons, setWaterVolumeGallons] = useState<number>(2500);
  const [status, setStatus] = useState<IrrigationStatus>('scheduled');
  const [soilMoistureBefore, setSoilMoistureBefore] = useState<number>(30);
  const [soilMoistureAfter, setSoilMoistureAfter] = useState<number>(65);
  const [notes, setNotes] = useState('');

  const openAddModal = () => {
    setEditingIrrigation(null);
    setFieldId(lands[0]?.id || '');
    setCropId('');
    setMethod('drip');
    setWaterSource('well');
    setScheduledDate(new Date().toISOString().split('T')[0]);
    setScheduledTime('06:00 AM');
    setDurationMinutes(90);
    setWaterVolumeGallons(3000);
    setStatus('scheduled');
    setSoilMoistureBefore(32);
    setSoilMoistureAfter(68);
    setNotes('');
    setIsModalOpen(true);
  };

  const openEditModal = (irr: Irrigation) => {
    setEditingIrrigation(irr);
    setFieldId(irr.fieldId);
    setCropId(irr.cropId || '');
    setMethod(irr.method);
    setWaterSource(irr.waterSource);
    setScheduledDate(irr.scheduledDate);
    setScheduledTime(irr.scheduledTime || '06:00 AM');
    setDurationMinutes(irr.durationMinutes);
    setWaterVolumeGallons(irr.waterVolumeGallons || 0);
    setStatus(irr.status);
    setSoilMoistureBefore(irr.soilMoistureBefore || 30);
    setSoilMoistureAfter(irr.soilMoistureAfter || 65);
    setNotes(irr.notes || '');
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fieldId || !scheduledDate || durationMinutes <= 0) return;

    if (editingIrrigation) {
      updateIrrigation(editingIrrigation.id, {
        fieldId,
        cropId: cropId || undefined,
        method,
        waterSource,
        scheduledDate,
        scheduledTime,
        durationMinutes: Number(durationMinutes),
        waterVolumeGallons: Number(waterVolumeGallons),
        status,
        soilMoistureBefore: Number(soilMoistureBefore),
        soilMoistureAfter: Number(soilMoistureAfter),
        notes
      });
    } else {
      addIrrigation({
        fieldId,
        cropId: cropId || undefined,
        method,
        waterSource,
        scheduledDate,
        scheduledTime,
        durationMinutes: Number(durationMinutes),
        waterVolumeGallons: Number(waterVolumeGallons),
        status,
        soilMoistureBefore: Number(soilMoistureBefore),
        soilMoistureAfter: Number(soilMoistureAfter),
        notes
      });
    }
    setIsModalOpen(false);
  };

  const filteredIrrigations = irrigations.filter(i => {
    const matchesStatus = statusFilter === 'all' || i.status === statusFilter;
    const matchesField = fieldFilter === 'all' || i.fieldId === fieldFilter;
    return matchesStatus && matchesField;
  });

  const totalGallonsUsed = irrigations
    .filter(i => i.status === 'completed')
    .reduce((acc, i) => acc + (i.waterVolumeGallons || 0), 0);

  const totalHoursWatered = Math.round(
    irrigations
      .filter(i => i.status === 'completed')
      .reduce((acc, i) => acc + i.durationMinutes, 0) / 60
  );

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <Droplets className="w-5 h-5 text-sky-600" />
            Irrigation & Water Management
          </h2>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            Schedule watering cycles, monitor soil moisture, and track source consumption
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center gap-1.5 px-4 py-2 bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Schedule Irrigation</span>
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">Completed Water Cycles</p>
          <p className="text-2xl font-bold text-sky-600 dark:text-sky-400 mt-1">
            {irrigations.filter(i => i.status === 'completed').length} <span className="text-sm font-normal text-stone-500">runs</span>
          </p>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
            {irrigations.filter(i => i.status === 'scheduled').length} upcoming in queue
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">Total Volume Pumped</p>
          <p className="text-2xl font-bold text-stone-900 dark:text-stone-100 mt-1">
            {totalGallonsUsed.toLocaleString()} <span className="text-sm font-normal text-stone-500">gallons</span>
          </p>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
            ~{Math.round(totalGallonsUsed * 3.78541).toLocaleString()} Liters
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">Runtime Hours</p>
          <p className="text-2xl font-bold text-stone-900 dark:text-stone-100 mt-1">
            {totalHoursWatered} <span className="text-sm font-normal text-stone-500">hours total</span>
          </p>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
            Drip & micro-sprinkler efficiency: 92%
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 flex flex-wrap items-center gap-3">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 text-xs bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
        >
          <option value="all">All Cycle Statuses</option>
          <option value="scheduled">Scheduled / Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
          <option value="skipped">Skipped / Rained Out</option>
        </select>

        <select
          value={fieldFilter}
          onChange={(e) => setFieldFilter(e.target.value)}
          className="px-3 py-2 text-xs bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
        >
          <option value="all">All Field Plots</option>
          {lands.map(l => (
            <option key={l.id} value={l.id}>{l.name}</option>
          ))}
        </select>
      </div>

      {/* Irrigation Cycle Cards */}
      {filteredIrrigations.length === 0 ? (
        <EmptyState
          icon={Droplets}
          title="No irrigation runs logged"
          description="Schedule drip or sprinkler watering cycles to keep moisture optimal for standing crops."
          actionLabel="Schedule Run"
          onAction={openAddModal}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredIrrigations.map(irr => {
            const field = lands.find(l => l.id === irr.fieldId);
            const crop = crops.find(c => c.id === irr.cropId);

            return (
              <div
                key={irr.id}
                className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 shadow-xs transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-base font-bold text-stone-900 dark:text-stone-100">
                          {field?.name || 'Field Plot'}
                        </span>
                        {crop && (
                          <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                            ({crop.name})
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                        {irr.method.toUpperCase()} • Source: {irr.waterSource}
                      </p>
                    </div>

                    <Badge
                      variant={
                        irr.status === 'completed' ? 'green' :
                        irr.status === 'in_progress' ? 'purple' :
                        irr.status === 'scheduled' ? 'sky' : 'stone'
                      }
                    >
                      {irr.status.replace('_', ' ').toUpperCase()}
                    </Badge>
                  </div>

                  {/* Run timing details */}
                  <div className="mt-3 p-3 rounded-xl bg-stone-50 dark:bg-stone-850 border border-stone-200/60 dark:border-stone-800 grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-stone-400 block text-[10px] uppercase font-medium">Scheduled Time</span>
                      <span className="font-semibold text-stone-800 dark:text-stone-200 block mt-0.5">
                        {irr.scheduledDate} {irr.scheduledTime ? `@ ${irr.scheduledTime}` : ''}
                      </span>
                    </div>

                    <div>
                      <span className="text-stone-400 block text-[10px] uppercase font-medium">Duration & Volume</span>
                      <span className="font-semibold text-stone-800 dark:text-stone-200 block mt-0.5">
                        {irr.durationMinutes} min • {irr.waterVolumeGallons ? `${irr.waterVolumeGallons.toLocaleString()} gal` : 'Direct flow'}
                      </span>
                    </div>

                    {irr.soilMoistureBefore !== undefined && (
                      <div className="col-span-2 pt-2 border-t border-stone-200/50 dark:border-stone-700/50 flex items-center justify-between">
                        <span className="text-stone-400 text-[11px] flex items-center gap-1">
                          <Gauge className="w-3.5 h-3.5" />
                          Soil Moisture:
                        </span>
                        <span className="font-semibold text-stone-800 dark:text-stone-200 text-xs">
                          {irr.soilMoistureBefore}% Before ➔ {irr.soilMoistureAfter || '--'}% After
                        </span>
                      </div>
                    )}
                  </div>

                  {irr.notes && (
                    <p className="mt-3 text-xs text-stone-500 dark:text-stone-400 italic">
                      "{irr.notes}"
                    </p>
                  )}
                </div>

                {/* Status action toggle buttons */}
                <div className="mt-4 pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {irr.status === 'scheduled' && (
                      <button
                        onClick={() => toggleIrrigationStatus(irr.id, 'completed')}
                        className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:hover:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Mark Done</span>
                      </button>
                    )}

                    {irr.status === 'scheduled' && (
                      <button
                        onClick={() => toggleIrrigationStatus(irr.id, 'skipped')}
                        className="px-2.5 py-1.5 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 text-stone-600 dark:text-stone-300 text-xs font-medium rounded-lg transition-colors"
                      >
                        Skip
                      </button>
                    )}

                    {irr.status === 'completed' && (
                      <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Watering Completed
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEditModal(irr)}
                      className="p-1.5 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleteTargetId(irr.id)}
                      className="p-1.5 text-stone-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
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

      {/* Add / Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingIrrigation ? "Edit Watering Schedule" : "Schedule Field Irrigation"}
        subtitle="Specify field, method, water volume, and planned run duration"
        maxWidth="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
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
                  <option key={l.id} value={l.id}>{l.name} ({l.sizeInAcres} ac)</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Irrigation Method</label>
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value as IrrigationMethod)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              >
                {METHODS.map(m => (
                  <option key={m} value={m}>{m.toUpperCase()}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Water Source</label>
              <select
                value={waterSource}
                onChange={(e) => setWaterSource(e.target.value as WaterSource)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              >
                {SOURCES.map(s => (
                  <option key={s} value={s}>{s.toUpperCase()}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Cycle Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as IrrigationStatus)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              >
                <option value="scheduled">Scheduled</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="skipped">Skipped</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Scheduled Date</label>
              <input
                type="date"
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Start Time</label>
              <input
                type="text"
                value={scheduledTime}
                onChange={(e) => setScheduledTime(e.target.value)}
                placeholder="e.g. 06:00 AM"
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Duration (Minutes)</label>
              <input
                type="number"
                min="5"
                step="5"
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Est. Volume (Gallons)</label>
              <input
                type="number"
                min="0"
                step="100"
                value={waterVolumeGallons}
                onChange={(e) => setWaterVolumeGallons(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Soil Moisture Before (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={soilMoistureBefore}
                onChange={(e) => setSoilMoistureBefore(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Target Moisture After (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={soilMoistureAfter}
                onChange={(e) => setSoilMoistureAfter(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Notes / Pump Operator Remarks</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              placeholder="e.g. Pump running at 45 PSI, valve 3 cleaned"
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
              className="px-5 py-2 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 active:bg-sky-800 rounded-xl shadow-xs transition-colors"
            >
              {editingIrrigation ? "Update Schedule" : "Schedule Run"}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteTargetId}
        onClose={() => setDeleteTargetId(null)}
        onConfirm={() => {
          if (deleteTargetId) deleteIrrigation(deleteTargetId);
        }}
        title="Delete Irrigation Run"
        message="Are you sure you want to remove this irrigation entry?"
      />

    </div>
  );
};
