import React, { useState } from 'react';
import { 
  Users, 
  Plus, 
  Search, 
  Phone, 
  Calendar, 
  DollarSign, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Edit3, 
  Trash2, 
  UserCheck,
  CreditCard,
  Briefcase
} from 'lucide-react';
import { useFarm } from '../../context/FarmContext';
import { Worker, Attendance, PaymentRecord } from '../../types';
import { Badge } from '../common/Badge';
import { Modal } from '../common/Modal';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { EmptyState } from '../common/EmptyState';

const ROLES = [
  'Farm Manager',
  'Field Supervisor',
  'Tractor & Machinery Operator',
  'Irrigation Specialist',
  'Harvester / Field Hand',
  'Spraying Technician',
  'General Labor'
];

export const WorkerModule: React.FC = () => {
  const { 
    workers, 
    attendances, 
    payments, 
    addWorker, 
    updateWorker, 
    deleteWorker, 
    recordAttendance, 
    recordPayment, 
    formatCurrency 
  } = useFarm();

  const [activeSubTab, setActiveSubTab] = useState<'workers' | 'attendance' | 'payroll'>('workers');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  // Worker Modal State
  const [isWorkerModalOpen, setIsWorkerModalOpen] = useState(false);
  const [editingWorker, setEditingWorker] = useState<Worker | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  // Worker Form State
  const [name, setName] = useState('');
  const [role, setRole] = useState(ROLES[0]);
  const [phone, setPhone] = useState('');
  const [dailyWage, setDailyWage] = useState<number>(120);
  const [paymentType, setPaymentType] = useState<'daily' | 'monthly' | 'hourly'>('daily');
  const [status, setStatus] = useState<'active' | 'on_leave' | 'inactive'>('active');
  const [joinedDate, setJoinedDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');

  // Payment Modal State
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [payWorkerId, setPayWorkerId] = useState('');
  const [payAmount, setPayAmount] = useState<number>(600);
  const [payDate, setPayDate] = useState(new Date().toISOString().split('T')[0]);
  const [payMethod, setPayMethod] = useState<'cash' | 'bank_transfer' | 'check'>('cash');
  const [payNotes, setPayNotes] = useState('');

  const openAddWorkerModal = () => {
    setEditingWorker(null);
    setName('');
    setRole(ROLES[4]);
    setPhone('');
    setDailyWage(120);
    setPaymentType('daily');
    setStatus('active');
    setJoinedDate(new Date().toISOString().split('T')[0]);
    setNotes('');
    setIsWorkerModalOpen(true);
  };

  const openEditWorkerModal = (w: Worker) => {
    setEditingWorker(w);
    setName(w.name);
    setRole(w.role);
    setPhone(w.phone || '');
    setDailyWage(w.dailyWage);
    setPaymentType(w.paymentType);
    setStatus(w.status);
    setJoinedDate(w.joinedDate);
    setNotes(w.notes || '');
    setIsWorkerModalOpen(true);
  };

  const handleWorkerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || dailyWage <= 0) return;

    if (editingWorker) {
      updateWorker(editingWorker.id, {
        name,
        role,
        phone,
        dailyWage: Number(dailyWage),
        paymentType,
        status,
        joinedDate,
        notes
      });
    } else {
      addWorker({
        name,
        role,
        phone,
        dailyWage: Number(dailyWage),
        paymentType,
        status,
        joinedDate,
        notes
      });
    }
    setIsWorkerModalOpen(false);
  };

  const openPaymentModal = (worker: Worker) => {
    setPayWorkerId(worker.id);
    // Suggest 5 days wage or custom amount
    setPayAmount(worker.dailyWage * 5);
    setPayDate(new Date().toISOString().split('T')[0]);
    setPayMethod('cash');
    setPayNotes(`Weekly wage payout for ${worker.name}`);
    setIsPayModalOpen(true);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!payWorkerId || payAmount <= 0) return;

    recordPayment({
      workerId: payWorkerId,
      amount: Number(payAmount),
      paymentDate: payDate,
      paymentMethod: payMethod,
      notes: payNotes,
      status: 'paid'
    });
    setIsPayModalOpen(false);
  };

  // Filtered workers
  const filteredWorkers = workers.filter(w => 
    w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    w.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeWorkersCount = workers.filter(w => w.status === 'active').length;
  const totalPaidWages = payments.reduce((acc, p) => acc + (p.amount || 0), 0);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <Users className="w-5 h-5 text-emerald-600" />
            Worker & Labor Management
          </h2>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            Track farm staff, mark daily field attendance, and disburse labor payroll
          </p>
        </div>

        <button
          onClick={openAddWorkerModal}
          className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Worker</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-between border-b border-stone-200 dark:border-stone-800">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveSubTab('workers')}
            className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-colors ${
              activeSubTab === 'workers'
                ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400'
                : 'border-transparent text-stone-500 hover:text-stone-900 dark:hover:text-stone-200'
            }`}
          >
            Staff Directory ({workers.length})
          </button>
          <button
            onClick={() => setActiveSubTab('attendance')}
            className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-colors ${
              activeSubTab === 'attendance'
                ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400'
                : 'border-transparent text-stone-500 hover:text-stone-900 dark:hover:text-stone-200'
            }`}
          >
            Daily Attendance
          </button>
          <button
            onClick={() => setActiveSubTab('payroll')}
            className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-colors ${
              activeSubTab === 'payroll'
                ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400'
                : 'border-transparent text-stone-500 hover:text-stone-900 dark:hover:text-stone-200'
            }`}
          >
            Wage Payouts & History
          </button>
        </div>

        <span className="text-xs text-stone-400 pb-3">
          Active: <strong className="text-emerald-600">{activeWorkersCount}</strong> workers
        </span>
      </div>

      {/* SUB-TAB 1: WORKERS DIRECTORY */}
      {activeSubTab === 'workers' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 flex items-center gap-3">
            <Search className="w-4 h-4 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search workers by name or role..."
              className="w-full bg-transparent text-xs sm:text-sm text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none"
            />
          </div>

          {filteredWorkers.length === 0 ? (
            <EmptyState
              icon={Users}
              title="No workers added"
              description="Register farm laborers and equipment operators to manage daily wages and tasks."
              actionLabel="Add Worker"
              onAction={openAddWorkerModal}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredWorkers.map(worker => (
                <div
                  key={worker.id}
                  className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">
                          {worker.name}
                        </h3>
                        <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                          {worker.role}
                        </p>
                      </div>

                      <Badge variant={worker.status === 'active' ? 'green' : 'stone'}>
                        {worker.status.toUpperCase()}
                      </Badge>
                    </div>

                    <div className="mt-3 p-3 rounded-xl bg-stone-50 dark:bg-stone-850 border border-stone-200/60 dark:border-stone-800 space-y-1.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-stone-400">Rate / Wage:</span>
                        <span className="font-bold text-stone-900 dark:text-stone-100">
                          {formatCurrency(worker.dailyWage)} / {worker.paymentType}
                        </span>
                      </div>

                      {worker.phone && (
                        <div className="flex items-center justify-between">
                          <span className="text-stone-400">Phone:</span>
                          <span className="font-mono text-stone-700 dark:text-stone-300">{worker.phone}</span>
                        </div>
                      )}

                      <div className="flex items-center justify-between">
                        <span className="text-stone-400">Joined:</span>
                        <span className="text-stone-500">{worker.joinedDate}</span>
                      </div>
                    </div>

                    {worker.notes && (
                      <p className="mt-2 text-[11px] text-stone-500 italic">
                        "{worker.notes}"
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                    <button
                      onClick={() => openPaymentModal(worker)}
                      className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:hover:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1"
                    >
                      <DollarSign className="w-3.5 h-3.5" />
                      <span>Pay Wages</span>
                    </button>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => openEditWorkerModal(worker)}
                        className="p-1.5 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setDeleteTargetId(worker.id)}
                        className="p-1.5 text-stone-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 2: ATTENDANCE */}
      {activeSubTab === 'attendance' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-emerald-600" />
              <span className="text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100">
                Attendance Date:
              </span>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-3 py-1.5 text-xs bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              />
            </div>

            <span className="text-xs text-stone-400">
              Click status to toggle worker daily attendance
            </span>
          </div>

          <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200/90 dark:border-stone-800 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-stone-50 dark:bg-stone-850/70 text-stone-500 dark:text-stone-400 text-[11px] uppercase font-semibold border-b border-stone-200 dark:border-stone-800">
                  <tr>
                    <th className="px-4 py-3">Worker Name</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3">Daily Wage</th>
                    <th className="px-4 py-3">Attendance Status</th>
                    <th className="px-4 py-3 text-right">Quick Mark</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                  {workers.map(worker => {
                    const record = attendances.find(a => a.workerId === worker.id && a.date === selectedDate);
                    const currentStatus = record?.status || 'present';

                    return (
                      <tr key={worker.id} className="hover:bg-stone-50/70 dark:hover:bg-stone-800/40">
                        <td className="px-4 py-3 font-bold text-stone-900 dark:text-stone-100">
                          {worker.name}
                        </td>
                        <td className="px-4 py-3 text-xs text-stone-500 dark:text-stone-400">
                          {worker.role}
                        </td>
                        <td className="px-4 py-3 font-semibold text-stone-800 dark:text-stone-200">
                          {formatCurrency(worker.dailyWage)}
                        </td>
                        <td className="px-4 py-3">
                          <Badge
                            variant={
                              currentStatus === 'present' ? 'green' :
                              currentStatus === 'half_day' ? 'amber' : 'red'
                            }
                          >
                            {currentStatus.toUpperCase()}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => recordAttendance(worker.id, selectedDate, 'present')}
                              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                                currentStatus === 'present'
                                  ? 'bg-emerald-600 text-white shadow-2xs'
                                  : 'bg-stone-100 dark:bg-stone-800 text-stone-600 hover:bg-emerald-50'
                              }`}
                            >
                              Present
                            </button>
                            <button
                              onClick={() => recordAttendance(worker.id, selectedDate, 'half_day')}
                              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                                currentStatus === 'half_day'
                                  ? 'bg-amber-600 text-white shadow-2xs'
                                  : 'bg-stone-100 dark:bg-stone-800 text-stone-600 hover:bg-amber-50'
                              }`}
                            >
                              Half-Day
                            </button>
                            <button
                              onClick={() => recordAttendance(worker.id, selectedDate, 'absent')}
                              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                                currentStatus === 'absent'
                                  ? 'bg-rose-600 text-white shadow-2xs'
                                  : 'bg-stone-100 dark:bg-stone-800 text-stone-600 hover:bg-rose-50'
                              }`}
                            >
                              Absent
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
        </div>
      )}

      {/* SUB-TAB 3: PAYROLL / PAYMENTS */}
      {activeSubTab === 'payroll' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase text-stone-400">Total Labor Disbursements</p>
              <p className="text-2xl font-bold text-stone-900 dark:text-stone-100 mt-0.5">
                {formatCurrency(totalPaidWages)}
              </p>
            </div>
            <span className="text-xs text-stone-500">{payments.length} wage payment records</span>
          </div>

          <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200/90 dark:border-stone-800 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-stone-50 dark:bg-stone-850/70 text-stone-500 dark:text-stone-400 text-[11px] uppercase font-semibold border-b border-stone-200 dark:border-stone-800">
                  <tr>
                    <th className="px-4 py-3">Date Paid</th>
                    <th className="px-4 py-3">Worker</th>
                    <th className="px-4 py-3">Notes & Period</th>
                    <th className="px-4 py-3">Method</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Amount Paid</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                  {payments.map(p => {
                    const worker = workers.find(w => w.id === p.workerId);
                    return (
                      <tr key={p.id} className="hover:bg-stone-50/70 dark:hover:bg-stone-800/40">
                        <td className="px-4 py-3 font-mono text-xs text-stone-600 dark:text-stone-400">
                          {p.paymentDate}
                        </td>
                        <td className="px-4 py-3 font-bold text-stone-900 dark:text-stone-100">
                          {worker?.name || 'Worker'}
                        </td>
                        <td className="px-4 py-3 text-stone-600 dark:text-stone-300">
                          {p.notes || 'Wage settlement'}
                        </td>
                        <td className="px-4 py-3 capitalize text-stone-500">
                          {p.paymentMethod.replace('_', ' ')}
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant="green">{p.status.toUpperCase()}</Badge>
                        </td>
                        <td className="px-4 py-3 text-right font-bold text-stone-900 dark:text-stone-100">
                          {formatCurrency(p.amount)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Worker Modal */}
      <Modal
        isOpen={isWorkerModalOpen}
        onClose={() => setIsWorkerModalOpen(false)}
        title={editingWorker ? "Edit Worker Profile" : "Add Farm Staff / Laborer"}
        subtitle="Register name, role, wage terms, and contact phone"
        maxWidth="md"
      >
        <form onSubmit={handleWorkerSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Mateo Ortiz"
              className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Role / Specialization</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              >
                {ROLES.map(r => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. (555) 234-5678"
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Wage Rate ($)</label>
              <input
                type="number"
                min="0"
                step="5"
                value={dailyWage}
                onChange={(e) => setDailyWage(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Pay Schedule</label>
              <select
                value={paymentType}
                onChange={(e) => setPaymentType(e.target.value as any)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              >
                <option value="daily">Per Day</option>
                <option value="monthly">Per Month</option>
                <option value="hourly">Per Hour</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Notes / Equipment Certified</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              placeholder="e.g. John Deere harvester certified, pesticide handling license"
              className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100 resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-stone-100 dark:border-stone-800">
            <button
              type="button"
              onClick={() => setIsWorkerModalOpen(false)}
              className="px-4 py-2 text-sm font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 rounded-xl shadow-xs transition-colors"
            >
              {editingWorker ? "Update Staff" : "Add Staff"}
            </button>
          </div>
        </form>
      </Modal>

      {/* Disburse Payment Modal */}
      <Modal
        isOpen={isPayModalOpen}
        onClose={() => setIsPayModalOpen(false)}
        title="Record Wage Payout"
        subtitle="Disburse labor wages and sync to farm expenses"
        maxWidth="md"
      >
        <form onSubmit={handlePaymentSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Payout Amount ($)</label>
              <input
                type="number"
                min="1"
                step="1"
                value={payAmount}
                onChange={(e) => setPayAmount(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Payment Date</label>
              <input
                type="date"
                value={payDate}
                onChange={(e) => setPayDate(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Payment Method</label>
            <select
              value={payMethod}
              onChange={(e) => setPayMethod(e.target.value as any)}
              className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
            >
              <option value="cash">Cash in Hand</option>
              <option value="bank_transfer">Direct Bank Transfer</option>
              <option value="check">Check</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Remarks / Period Covered</label>
            <input
              type="text"
              value={payNotes}
              onChange={(e) => setPayNotes(e.target.value)}
              placeholder="e.g. Week 32 wage + overtime bonus"
              className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-stone-100 dark:border-stone-800">
            <button
              type="button"
              onClick={() => setIsPayModalOpen(false)}
              className="px-4 py-2 text-sm font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 rounded-xl shadow-xs transition-colors"
            >
              Disburse & Log
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteTargetId}
        onClose={() => setDeleteTargetId(null)}
        onConfirm={() => {
          if (deleteTargetId) deleteWorker(deleteTargetId);
        }}
        title="Remove Staff Record"
        message="Are you sure you want to remove this worker? Their past wage records and attendance logs will remain stored."
      />

    </div>
  );
};
