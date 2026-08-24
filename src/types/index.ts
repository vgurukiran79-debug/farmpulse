export type CropStatus = 'planned' | 'growing' | 'harvested' | 'failed';
export type GrowthStage = 'Germination' | 'Vegetative' | 'Flowering' | 'Ripening' | 'Ready for Harvest';

export type OwnershipStatus = 'owned' | 'leased';
export type SoilType = 'Loam' | 'Clay' | 'Sandy' | 'Silt' | 'Peat' | 'Chalky' | 'Black Soil' | 'Red Soil' | 'Alluvial';

export type ExpenseCategory = 
  | 'seeds' 
  | 'labor' 
  | 'equipment' 
  | 'fuel' 
  | 'fertilizer' 
  | 'pesticide' 
  | 'irrigation' 
  | 'maintenance' 
  | 'misc';

export type FertilizerCategory = 'chemical' | 'organic' | 'pesticide' | 'bio' | 'micronutrient';
export type ApplicationMethod = 'broadcasting' | 'drip/fertigation' | 'foliar spray' | 'soil injection' | 'manual';

export type IrrigationMethod = 'drip' | 'sprinkler' | 'flood' | 'furrow' | 'center-pivot' | 'manual';
export type WaterSource = 
  | 'Tube Well / Borewell' 
  | 'Canal' 
  | 'Drip Network' 
  | 'Rainwater Harvesting' 
  | 'River Pump' 
  | 'Sprinkler'
  | 'well'
  | 'canal'
  | 'borehole'
  | 'rainwater harvesting'
  | 'river/stream'
  | 'municipal';

export type IrrigationFrequency = 'Daily' | 'Every 2 Days' | 'Weekly' | 'Bi-Weekly' | 'As Needed';
export type IrrigationStatus = 'scheduled' | 'in_progress' | 'completed' | 'skipped';

export type QualityGrade = 
  | 'Grade A (Premium)' 
  | 'Grade B (Standard)' 
  | 'Grade C (Processing/Feed)'
  | 'Grade A / Premium'
  | 'Grade B / Standard'
  | 'Grade C / Processing'
  | 'Export Quality';

export type YieldUnit = 'kg' | 'tons' | 'quintals' | 'bushels' | 'crates' | 'bags';

export type WorkerRole = 
  | 'Farm Laborer' 
  | 'Tractor Operator' 
  | 'Irrigation Specialist' 
  | 'Harvester' 
  | 'Supervisor' 
  | 'Agronomist' 
  | 'Maintenance Tech'
  | 'Farm Manager'
  | 'Field Supervisor'
  | 'Tractor & Machinery Operator'
  | 'Harvester / Field Hand'
  | 'Spraying Technician'
  | 'General Labor';

export type WageType = 'daily' | 'monthly' | 'hourly' | 'piece_rate';
export type AttendanceStatus = 'present' | 'absent' | 'half_day' | 'leave';
export type PaymentType = 'wage' | 'bonus' | 'advance' | 'overtime';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  farmName: string;
  location: string;
  currency: string;
  currencySymbol: string;
  areaUnit: 'acres' | 'hectares';
  avatar?: string;
}

export interface Land {
  id: string;
  name: string;
  sizeInAcres: number;
  soilType: SoilType;
  ownershipStatus: OwnershipStatus;
  leaseCostPerYear?: number;
  coordinates?: string;
  notes?: string;
  status: 'active' | 'fallow' | 'preparing';
  colorTag?: string;
  createdAt: string;
}

export interface Crop {
  id: string;
  name: string;
  variety: string;
  fieldId: string;
  sowingDate: string;
  expectedHarvestDate: string;
  actualHarvestDate?: string;
  area: number;
  status: CropStatus;
  growthStage: GrowthStage;
  expectedYieldQuantity: number;
  expectedYieldUnit: YieldUnit;
  estimatedRevenue?: number;
  notes?: string;
  createdAt: string;
}

export interface Expense {
  id: string;
  category: ExpenseCategory;
  amount: number;
  date: string;
  fieldId?: string;
  cropId?: string;
  paymentMethod: 'cash' | 'bank_transfer' | 'card' | 'credit' | 'check' | 'mobile_money';
  note?: string;
  receiptName?: string;
  createdAt: string;
}

export interface Fertilizer {
  id: string;
  name: string;
  category: FertilizerCategory;
  quantity: number;
  unit: 'kg' | 'bags' | 'liters' | 'tons';
  cost: number;
  dateApplied: string;
  fieldId: string;
  cropId?: string;
  applicationMethod: ApplicationMethod;
  nextApplicationDate?: string;
  appliedBy?: string;
  notes?: string;
  createdAt: string;
}

export interface Irrigation {
  id: string;
  fieldId: string;
  cropId?: string;
  method?: IrrigationMethod;
  waterSource: WaterSource;
  frequency?: IrrigationFrequency;
  durationMinutes: number;
  waterUsageLiters?: number;
  waterVolumeGallons?: number;
  scheduledDate: string;
  scheduledTime?: string;
  status: IrrigationStatus;
  completedAt?: string;
  soilMoistureBefore?: number;
  soilMoistureAfter?: number;
  notes?: string;
  createdAt: string;
}

export interface Harvest {
  id: string;
  cropId: string;
  fieldId?: string;
  harvestDate: string;
  quantity?: number;
  quantityHarvested?: number;
  unit: YieldUnit;
  qualityGrade: QualityGrade;
  soldQuantity?: number;
  quantitySold?: number;
  pricePerUnit?: number;
  salePricePerUnit?: number;
  totalRevenue: number;
  buyerName?: string;
  storageLocation?: string;
  paymentStatus?: 'received' | 'pending' | 'partial';
  notes?: string;
  createdAt: string;
}

export interface Worker {
  id: string;
  name: string;
  role: string;
  phone?: string;
  wageType?: WageType;
  wageRate?: number;
  dailyWage: number;
  paymentType: 'daily' | 'monthly' | 'hourly';
  joinDate?: string;
  joinedDate: string;
  status: 'active' | 'inactive' | 'on_leave';
  emergencyContact?: string;
  notes?: string;
  createdAt: string;
}

export interface Attendance {
  id: string;
  workerId: string;
  date: string;
  status: AttendanceStatus;
  hoursWorked?: number;
  notes?: string;
  createdAt: string;
}

export interface Payment {
  id: string;
  workerId: string;
  amount: number;
  paymentDate: string;
  date?: string;
  type?: PaymentType;
  notes?: string;
  note?: string;
  paymentMethod: 'cash' | 'bank_transfer' | 'check' | 'mobile_money' | 'card';
  status: 'paid' | 'pending';
  createdAt: string;
}

export type PaymentRecord = Payment;

export type ActiveTab = 
  | 'dashboard'
  | 'crops'
  | 'land'
  | 'expenses'
  | 'fertilizer'
  | 'irrigation'
  | 'harvest'
  | 'workers'
  | 'profitloss';
