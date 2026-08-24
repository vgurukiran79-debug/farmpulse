import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  UserProfile, 
  Land, 
  Crop, 
  Expense, 
  Fertilizer, 
  Irrigation, 
  Harvest, 
  Worker, 
  Attendance, 
  Payment,
  ActiveTab
} from '../types';
import { 
  initialUser, 
  initialLands, 
  initialCrops, 
  initialExpenses, 
  initialFertilizers, 
  initialIrrigations, 
  initialHarvests, 
  initialWorkers, 
  initialAttendances, 
  initialPayments 
} from '../data/seedData';

interface FarmContextType {
  // Navigation
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;

  // Entities
  userProfile: UserProfile;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  
  lands: Land[];
  addLand: (land: Omit<Land, 'id' | 'createdAt'>) => void;
  updateLand: (id: string, land: Partial<Land>) => void;
  deleteLand: (id: string) => void;

  crops: Crop[];
  addCrop: (crop: Omit<Crop, 'id' | 'createdAt'>) => void;
  updateCrop: (id: string, crop: Partial<Crop>) => void;
  deleteCrop: (id: string) => void;

  expenses: Expense[];
  addExpense: (expense: Omit<Expense, 'id' | 'createdAt'>) => void;
  updateExpense: (id: string, expense: Partial<Expense>) => void;
  deleteExpense: (id: string) => void;

  fertilizers: Fertilizer[];
  addFertilizer: (fert: Omit<Fertilizer, 'id' | 'createdAt'>) => void;
  updateFertilizer: (id: string, fert: Partial<Fertilizer>) => void;
  deleteFertilizer: (id: string) => void;

  irrigations: Irrigation[];
  addIrrigation: (irrig: Omit<Irrigation, 'id' | 'createdAt'>) => void;
  updateIrrigation: (id: string, irrig: Partial<Irrigation>) => void;
  deleteIrrigation: (id: string) => void;
  toggleIrrigationStatus: (id: string, status: 'completed' | 'scheduled' | 'skipped') => void;

  harvests: Harvest[];
  addHarvest: (harvest: Omit<Harvest, 'id' | 'createdAt'>) => void;
  updateHarvest: (id: string, harvest: Partial<Harvest>) => void;
  deleteHarvest: (id: string) => void;

  workers: Worker[];
  addWorker: (worker: Omit<Worker, 'id' | 'createdAt'>) => void;
  updateWorker: (id: string, worker: Partial<Worker>) => void;
  deleteWorker: (id: string) => void;

  attendances: Attendance[];
  markAttendance: (workerId: string, date: string, status: Attendance['status'], hoursWorked?: number, notes?: string) => void;
  markBatchAttendance: (date: string, records: { workerId: string; status: Attendance['status']; hoursWorked?: number }[]) => void;
  deleteAttendance: (id: string) => void;

  payments: Payment[];
  addPayment: (payment: Omit<Payment, 'id' | 'createdAt'>) => void;
  deletePayment: (id: string) => void;

  // Calculated Metrics
  totalLandArea: number;
  activeLandArea: number;
  totalRevenue: number;
  totalExpenses: number;
  netProfit: number;
  profitMargin: number;
  formatCurrency: (amount: number) => string;

  // Utilities
  resetToDemoData: () => void;
  exportDataJSON: () => void;
  importDataJSON: (jsonString: string) => boolean;
}

const FarmContext = createContext<FarmContextType | undefined>(undefined);

const STORAGE_KEYS = {
  USER: 'farmpulse_user',
  LANDS: 'farmpulse_lands',
  CROPS: 'farmpulse_crops',
  EXPENSES: 'farmpulse_expenses',
  FERTILIZERS: 'farmpulse_fertilizers',
  IRRIGATIONS: 'farmpulse_irrigations',
  HARVESTS: 'farmpulse_harvests',
  WORKERS: 'farmpulse_workers',
  ATTENDANCE: 'farmpulse_attendances',
  PAYMENTS: 'farmpulse_payments',
};

export const FarmProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.USER);
    return saved ? JSON.parse(saved) : initialUser;
  });

  const [lands, setLands] = useState<Land[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.LANDS);
    return saved ? JSON.parse(saved) : initialLands;
  });

  const [crops, setCrops] = useState<Crop[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CROPS);
    return saved ? JSON.parse(saved) : initialCrops;
  });

  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.EXPENSES);
    return saved ? JSON.parse(saved) : initialExpenses;
  });

  const [fertilizers, setFertilizers] = useState<Fertilizer[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.FERTILIZERS);
    return saved ? JSON.parse(saved) : initialFertilizers;
  });

  const [irrigations, setIrrigations] = useState<Irrigation[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.IRRIGATIONS);
    return saved ? JSON.parse(saved) : initialIrrigations;
  });

  const [harvests, setHarvests] = useState<Harvest[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.HARVESTS);
    return saved ? JSON.parse(saved) : initialHarvests;
  });

  const [workers, setWorkers] = useState<Worker[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.WORKERS);
    return saved ? JSON.parse(saved) : initialWorkers;
  });

  const [attendances, setAttendances] = useState<Attendance[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ATTENDANCE);
    return saved ? JSON.parse(saved) : initialAttendances;
  });

  const [payments, setPayments] = useState<Payment[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PAYMENTS);
    return saved ? JSON.parse(saved) : initialPayments;
  });

  // Sync to localStorage
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userProfile)); }, [userProfile]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.LANDS, JSON.stringify(lands)); }, [lands]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.CROPS, JSON.stringify(crops)); }, [crops]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.EXPENSES, JSON.stringify(expenses)); }, [expenses]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.FERTILIZERS, JSON.stringify(fertilizers)); }, [fertilizers]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.IRRIGATIONS, JSON.stringify(irrigations)); }, [irrigations]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.HARVESTS, JSON.stringify(harvests)); }, [harvests]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.WORKERS, JSON.stringify(workers)); }, [workers]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify(attendances)); }, [attendances]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify(payments)); }, [payments]);

  // Profile
  const updateUserProfile = (profile: Partial<UserProfile>) => {
    setUserProfile(prev => ({ ...prev, ...profile }));
  };

  // Land actions
  const addLand = (landData: Omit<Land, 'id' | 'createdAt'>) => {
    const newLand: Land = {
      ...landData,
      id: `land_${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setLands(prev => [newLand, ...prev]);
  };

  const updateLand = (id: string, updated: Partial<Land>) => {
    setLands(prev => prev.map(item => item.id === id ? { ...item, ...updated } : item));
  };

  const deleteLand = (id: string) => {
    setLands(prev => prev.filter(item => item.id !== id));
  };

  // Crop actions
  const addCrop = (cropData: Omit<Crop, 'id' | 'createdAt'>) => {
    const newCrop: Crop = {
      ...cropData,
      id: `crop_${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setCrops(prev => [newCrop, ...prev]);
  };

  const updateCrop = (id: string, updated: Partial<Crop>) => {
    setCrops(prev => prev.map(item => item.id === id ? { ...item, ...updated } : item));
  };

  const deleteCrop = (id: string) => {
    setCrops(prev => prev.filter(item => item.id !== id));
  };

  // Expense actions
  const addExpense = (expenseData: Omit<Expense, 'id' | 'createdAt'>) => {
    const newExpense: Expense = {
      ...expenseData,
      id: `exp_${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setExpenses(prev => [newExpense, ...prev]);
  };

  const updateExpense = (id: string, updated: Partial<Expense>) => {
    setExpenses(prev => prev.map(item => item.id === id ? { ...item, ...updated } : item));
  };

  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(item => item.id !== id));
  };

  // Fertilizer actions
  const addFertilizer = (fertData: Omit<Fertilizer, 'id' | 'createdAt'>) => {
    const newFert: Fertilizer = {
      ...fertData,
      id: `fert_${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setFertilizers(prev => [newFert, ...prev]);
    // Also record as expense if cost > 0
    if (fertData.cost && fertData.cost > 0) {
      addExpense({
        category: fertData.category === 'pesticide' ? 'pesticide' : 'fertilizer',
        amount: fertData.cost,
        date: fertData.dateApplied,
        fieldId: fertData.fieldId,
        cropId: fertData.cropId,
        paymentMethod: 'card',
        note: `Application: ${fertData.name} (${fertData.quantity} ${fertData.unit})`
      });
    }
  };

  const updateFertilizer = (id: string, updated: Partial<Fertilizer>) => {
    setFertilizers(prev => prev.map(item => item.id === id ? { ...item, ...updated } : item));
  };

  const deleteFertilizer = (id: string) => {
    setFertilizers(prev => prev.filter(item => item.id !== id));
  };

  // Irrigation actions
  const addIrrigation = (irrigData: Omit<Irrigation, 'id' | 'createdAt'>) => {
    const newIrrig: Irrigation = {
      ...irrigData,
      id: `irrig_${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setIrrigations(prev => [newIrrig, ...prev]);
  };

  const updateIrrigation = (id: string, updated: Partial<Irrigation>) => {
    setIrrigations(prev => prev.map(item => item.id === id ? { ...item, ...updated } : item));
  };

  const deleteIrrigation = (id: string) => {
    setIrrigations(prev => prev.filter(item => item.id !== id));
  };

  const toggleIrrigationStatus = (id: string, status: 'completed' | 'scheduled' | 'skipped') => {
    setIrrigations(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          status,
          completedAt: status === 'completed' ? new Date().toISOString().replace('T', ' ').substring(0, 16) : undefined
        };
      }
      return item;
    }));
  };

  // Harvest actions
  const addHarvest = (harvestData: Omit<Harvest, 'id' | 'createdAt'>) => {
    const newHarvest: Harvest = {
      ...harvestData,
      id: `harv_${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setHarvests(prev => [newHarvest, ...prev]);
  };

  const updateHarvest = (id: string, updated: Partial<Harvest>) => {
    setHarvests(prev => prev.map(item => item.id === id ? { ...item, ...updated } : item));
  };

  const deleteHarvest = (id: string) => {
    setHarvests(prev => prev.filter(item => item.id !== id));
  };

  // Worker actions
  const addWorker = (workerData: Omit<Worker, 'id' | 'createdAt'>) => {
    const newWorker: Worker = {
      ...workerData,
      id: `wrk_${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setWorkers(prev => [...prev, newWorker]);
  };

  const updateWorker = (id: string, updated: Partial<Worker>) => {
    setWorkers(prev => prev.map(item => item.id === id ? { ...item, ...updated } : item));
  };

  const deleteWorker = (id: string) => {
    setWorkers(prev => prev.filter(item => item.id !== id));
  };

  // Attendance actions
  const markAttendance = (workerId: string, date: string, status: Attendance['status'], hoursWorked = 8, notes?: string) => {
    setAttendances(prev => {
      const existingIdx = prev.findIndex(a => a.workerId === workerId && a.date === date);
      if (existingIdx >= 0) {
        const copy = [...prev];
        copy[existingIdx] = { ...copy[existingIdx], status, hoursWorked, notes };
        return copy;
      } else {
        const newRecord: Attendance = {
          id: `att_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`,
          workerId,
          date,
          status,
          hoursWorked,
          notes,
          createdAt: new Date().toISOString().split('T')[0]
        };
        return [newRecord, ...prev];
      }
    });
  };

  const markBatchAttendance = (date: string, records: { workerId: string; status: Attendance['status']; hoursWorked?: number }[]) => {
    records.forEach(r => {
      markAttendance(r.workerId, date, r.status, r.hoursWorked ?? 8);
    });
  };

  const deleteAttendance = (id: string) => {
    setAttendances(prev => prev.filter(item => item.id !== id));
  };

  // Payment actions
  const addPayment = (paymentData: Omit<Payment, 'id' | 'createdAt'>) => {
    const newPayment: Payment = {
      ...paymentData,
      id: `pay_${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setPayments(prev => [newPayment, ...prev]);

    // Also record into Expenses under 'labor'
    const worker = workers.find(w => w.id === paymentData.workerId);
    addExpense({
      category: 'labor',
      amount: paymentData.amount,
      date: paymentData.date,
      paymentMethod: paymentData.paymentMethod === 'mobile_money' ? 'cash' : paymentData.paymentMethod,
      note: `Wage Payment to ${worker?.name || 'Worker'} (${paymentData.type})`
    });
  };

  const deletePayment = (id: string) => {
    setPayments(prev => prev.filter(item => item.id !== id));
  };

  // Calculations
  const totalLandArea = lands.reduce((acc, land) => acc + (Number(land.sizeInAcres) || 0), 0);
  
  const activeLandArea = crops
    .filter(c => c.status === 'growing' || c.status === 'planned')
    .reduce((acc, crop) => acc + (Number(crop.area) || 0), 0);

  const totalRevenue = harvests.reduce((acc, h) => acc + (Number(h.totalRevenue) || 0), 0);
  
  const totalExpenses = expenses.reduce((acc, e) => acc + (Number(e.amount) || 0), 0);
  
  const netProfit = totalRevenue - totalExpenses;
  
  const profitMargin = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;

  const formatCurrency = (amount: number) => {
    const symbol = userProfile.currencySymbol || '$';
    return `${symbol}${amount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
  };

  // Demo reset
  const resetToDemoData = () => {
    setUserProfile(initialUser);
    setLands(initialLands);
    setCrops(initialCrops);
    setExpenses(initialExpenses);
    setFertilizers(initialFertilizers);
    setIrrigations(initialIrrigations);
    setHarvests(initialHarvests);
    setWorkers(initialWorkers);
    setAttendances(initialAttendances);
    setPayments(initialPayments);
  };

  const exportDataJSON = () => {
    const fullData = {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      userProfile,
      lands,
      crops,
      expenses,
      fertilizers,
      irrigations,
      harvests,
      workers,
      attendances,
      payments
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(fullData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `farmpulse_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const importDataJSON = (jsonString: string): boolean => {
    try {
      const data = JSON.parse(jsonString);
      if (data.lands && data.crops) {
        if (data.userProfile) setUserProfile(data.userProfile);
        if (data.lands) setLands(data.lands);
        if (data.crops) setCrops(data.crops);
        if (data.expenses) setExpenses(data.expenses);
        if (data.fertilizers) setFertilizers(data.fertilizers);
        if (data.irrigations) setIrrigations(data.irrigations);
        if (data.harvests) setHarvests(data.harvests);
        if (data.workers) setWorkers(data.workers);
        if (data.attendances) setAttendances(data.attendances);
        if (data.payments) setPayments(data.payments);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  return (
    <FarmContext.Provider value={{
      activeTab,
      setActiveTab,
      userProfile,
      updateUserProfile,
      lands,
      addLand,
      updateLand,
      deleteLand,
      crops,
      addCrop,
      updateCrop,
      deleteCrop,
      expenses,
      addExpense,
      updateExpense,
      deleteExpense,
      fertilizers,
      addFertilizer,
      updateFertilizer,
      deleteFertilizer,
      irrigations,
      addIrrigation,
      updateIrrigation,
      deleteIrrigation,
      toggleIrrigationStatus,
      harvests,
      addHarvest,
      updateHarvest,
      deleteHarvest,
      workers,
      addWorker,
      updateWorker,
      deleteWorker,
      attendances,
      markAttendance,
      markBatchAttendance,
      deleteAttendance,
      payments,
      addPayment,
      deletePayment,
      totalLandArea,
      activeLandArea,
      totalRevenue,
      totalExpenses,
      netProfit,
      profitMargin,
      formatCurrency,
      resetToDemoData,
      exportDataJSON,
      importDataJSON
    }}>
      {children}
    </FarmContext.Provider>
  );
};

export const useFarm = () => {
  const context = useContext(FarmContext);
  if (!context) {
    throw new Error('useFarm must be used within a FarmProvider');
  }
  return context;
};
