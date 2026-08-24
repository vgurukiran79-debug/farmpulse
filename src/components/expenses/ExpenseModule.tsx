import React, { useState } from 'react';
import { 
  Receipt, 
  Plus, 
  Search, 
  Filter, 
  Trash2, 
  Edit3, 
  Calendar, 
  DollarSign, 
  CreditCard, 
  Tag,
  Paperclip,
  Download
} from 'lucide-react';
import { useFarm } from '../../context/FarmContext';
import { Expense, ExpenseCategory } from '../../types';
import { Badge } from '../common/Badge';
import { Modal } from '../common/Modal';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { EmptyState } from '../common/EmptyState';

const CATEGORIES: { id: ExpenseCategory; label: string; color: string }[] = [
  { id: 'seeds', label: 'Seeds & Plants', color: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' },
  { id: 'fertilizer', label: 'Fertilizers', color: 'bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300' },
  { id: 'pesticide', label: 'Pesticides & Bio-sprays', color: 'bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300' },
  { id: 'labor', label: 'Labor & Wages', color: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300' },
  { id: 'fuel', label: 'Fuel & Diesel', color: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300' },
  { id: 'equipment', label: 'Equipment & Machinery', color: 'bg-pink-50 text-pink-700 dark:bg-pink-950 dark:text-pink-300' },
  { id: 'irrigation', label: 'Irrigation & Water', color: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300' },
  { id: 'maintenance', label: 'Repairs & Upkeep', color: 'bg-slate-50 text-slate-700 dark:bg-slate-900 dark:text-slate-300' },
  { id: 'misc', label: 'Miscellaneous', color: 'bg-stone-100 text-stone-700 dark:bg-stone-800 dark:text-stone-300' }
];

export const ExpenseModule: React.FC = () => {
  const { 
    expenses, 
    lands, 
    crops, 
    addExpense, 
    updateExpense, 
    deleteExpense, 
    formatCurrency 
  } = useFarm();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedField, setSelectedField] = useState<string>('all');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  // Form State
  const [category, setCategory] = useState<ExpenseCategory>('seeds');
  const [amount, setAmount] = useState<number>(500);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [fieldId, setFieldId] = useState<string>('');
  const [cropId, setCropId] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'bank_transfer' | 'card' | 'credit'>('card');
  const [note, setNote] = useState('');
  const [receiptName, setReceiptName] = useState('');

  const openAddModal = (presetCategory?: ExpenseCategory) => {
    setEditingExpense(null);
    setCategory(presetCategory || 'seeds');
    setAmount(350);
    setDate(new Date().toISOString().split('T')[0]);
    setFieldId('');
    setCropId('');
    setPaymentMethod('card');
    setNote('');
    setReceiptName('');
    setIsModalOpen(true);
  };

  const openEditModal = (exp: Expense) => {
    setEditingExpense(exp);
    setCategory(exp.category);
    setAmount(exp.amount);
    setDate(exp.date);
    setFieldId(exp.fieldId || '');
    setCropId(exp.cropId || '');
    setPaymentMethod(exp.paymentMethod);
    setNote(exp.note || '');
    setReceiptName(exp.receiptName || '');
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!category || amount <= 0 || !date) return;

    if (editingExpense) {
      updateExpense(editingExpense.id, {
        category,
        amount: Number(amount),
        date,
        fieldId: fieldId || undefined,
        cropId: cropId || undefined,
        paymentMethod,
        note,
        receiptName: receiptName || undefined
      });
    } else {
      addExpense({
        category,
        amount: Number(amount),
        date,
        fieldId: fieldId || undefined,
        cropId: cropId || undefined,
        paymentMethod,
        note,
        receiptName: receiptName || undefined
      });
    }
    setIsModalOpen(false);
  };

  // Filtered expenses
  const filteredExpenses = expenses.filter(e => {
    const matchesSearch = (e.note || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
                          e.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'all' || e.category === selectedCategory;
    const matchesField = selectedField === 'all' || e.fieldId === selectedField;
    return matchesSearch && matchesCat && matchesField;
  });

  const totalFilteredAmount = filteredExpenses.reduce((acc, e) => acc + (Number(e.amount) || 0), 0);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <Receipt className="w-5 h-5 text-emerald-600" />
            Farm Expense Ledger
          </h2>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            Track operational costs, input purchases, machinery fuel, and field labor
          </p>
        </div>

        <button
          onClick={() => openAddModal()}
          className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Log Expense</span>
        </button>
      </div>

      {/* Category Pills Filter Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
            selectedCategory === 'all'
              ? 'bg-emerald-600 text-white'
              : 'bg-white dark:bg-stone-850 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800 hover:bg-stone-50'
          }`}
        >
          All Categories ({expenses.length})
        </button>
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
              selectedCategory === cat.id
                ? 'bg-emerald-600 text-white'
                : 'bg-white dark:bg-stone-850 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800 hover:bg-stone-50'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Search & Field Filters */}
      <div className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-1 min-w-[220px]">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search expenses, notes, vendors..."
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
            />
          </div>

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

        <div className="flex items-center gap-2">
          <span className="text-xs text-stone-400">Total Filtered:</span>
          <span className="text-sm font-bold text-rose-600 dark:text-rose-400">
            {formatCurrency(totalFilteredAmount)}
          </span>
        </div>
      </div>

      {/* Expense Table List */}
      {filteredExpenses.length === 0 ? (
        <EmptyState
          icon={Receipt}
          title="No expense logs found"
          description="Log seed orders, fuel purchases, repair bills, and chemical costs to calculate real farm margins."
          actionLabel="Log First Expense"
          onAction={() => openAddModal()}
        />
      ) : (
        <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200/90 dark:border-stone-800 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-stone-50 dark:bg-stone-850/70 text-stone-500 dark:text-stone-400 text-[11px] uppercase font-semibold border-b border-stone-200 dark:border-stone-800">
                <tr>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Notes & Details</th>
                  <th className="px-4 py-3">Field / Crop</th>
                  <th className="px-4 py-3">Payment</th>
                  <th className="px-4 py-3 text-right">Amount</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                {filteredExpenses.map(exp => {
                  const field = lands.find(l => l.id === exp.fieldId);
                  const crop = crops.find(c => c.id === exp.cropId);
                  const catConfig = CATEGORIES.find(c => c.id === exp.category);

                  return (
                    <tr key={exp.id} className="hover:bg-stone-50/70 dark:hover:bg-stone-800/40 transition-colors">
                      <td className="px-4 py-3 font-mono text-xs text-stone-600 dark:text-stone-400 whitespace-nowrap">
                        {exp.date}
                      </td>
                      
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${catConfig?.color || 'bg-stone-100'}`}>
                          {catConfig?.label || exp.category}
                        </span>
                      </td>

                      <td className="px-4 py-3">
                        <p className="font-medium text-stone-900 dark:text-stone-100">
                          {exp.note || 'Farm operational cost'}
                        </p>
                        {exp.receiptName && (
                          <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 mt-0.5">
                            <Paperclip className="w-3 h-3" />
                            {exp.receiptName}
                          </span>
                        )}
                      </td>

                      <td className="px-4 py-3 text-xs text-stone-500 dark:text-stone-400 whitespace-nowrap">
                        {field?.name ? (
                          <span className="font-medium text-stone-800 dark:text-stone-200">
                            {field.name}
                            {crop && ` (${crop.name})`}
                          </span>
                        ) : (
                          <span className="text-stone-400">General Farm</span>
                        )}
                      </td>

                      <td className="px-4 py-3 text-xs capitalize text-stone-600 dark:text-stone-400 whitespace-nowrap">
                        {exp.paymentMethod.replace('_', ' ')}
                      </td>

                      <td className="px-4 py-3 text-right font-bold text-stone-900 dark:text-stone-100 whitespace-nowrap">
                        {formatCurrency(exp.amount)}
                      </td>

                      <td className="px-4 py-3 text-center whitespace-nowrap">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            onClick={() => openEditModal(exp)}
                            className="p-1.5 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setDeleteTargetId(exp.id)}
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

      {/* Add / Edit Expense Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingExpense ? "Edit Expense Log" : "Record Farm Expense"}
        subtitle="Log costs with field tags, receipts, and payment methods"
        maxWidth="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Expense Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                required
              >
                {CATEGORIES.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Amount ($)</label>
              <input
                type="number"
                step="0.01"
                min="0.01"
                value={amount}
                onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Expense Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Payment Method</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as any)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              >
                <option value="card">Credit / Debit Card</option>
                <option value="bank_transfer">Bank Wire / EFT</option>
                <option value="cash">Cash on Delivery</option>
                <option value="credit">Agri-Credit / Account</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Related Field Plot (Optional)</label>
              <select
                value={fieldId}
                onChange={(e) => setFieldId(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              >
                <option value="">General Farm Operations (No Field)</option>
                {lands.map(l => (
                  <option key={l.id} value={l.id}>{l.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Related Crop (Optional)</label>
              <select
                value={cropId}
                onChange={(e) => setCropId(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              >
                <option value="">No specific crop</option>
                {crops.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Item Description / Vendor Note</label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. 50 bags NPK 10-10-10 from Valley Agronomy Supply"
              className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">Receipt Ref / File Name</label>
            <input
              type="text"
              value={receiptName}
              onChange={(e) => setReceiptName(e.target.value)}
              placeholder="e.g. invoice_4901_valley.pdf"
              className="w-full px-3 py-2 text-sm bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100"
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
              {editingExpense ? "Update Expense" : "Save Expense"}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteTargetId}
        onClose={() => setDeleteTargetId(null)}
        onConfirm={() => {
          if (deleteTargetId) deleteExpense(deleteTargetId);
        }}
        title="Delete Expense Entry"
        message="Are you sure you want to delete this expense record? This will adjust your overall farm profit and loss calculation."
      />

    </div>
  );
};
