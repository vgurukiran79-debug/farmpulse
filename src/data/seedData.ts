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
  Payment 
} from '../types';

export const initialUser: UserProfile = {
  id: 'usr_001',
  name: 'Marcus Holloway',
  email: 'marcus@greenvalleyfarms.com',
  farmName: 'GreenValley Heritage Farm',
  location: 'Willamette Valley, OR',
  currency: 'USD',
  currencySymbol: '$',
  areaUnit: 'acres',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'
};

export const initialLands: Land[] = [
  {
    id: 'land_01',
    name: 'North Meadow Plot A',
    sizeInAcres: 45.5,
    soilType: 'Loam',
    ownershipStatus: 'owned',
    coordinates: '44.9429° N, 123.0351° W',
    notes: 'High organic matter, excellent natural drainage, primary plot for grain and legumes.',
    status: 'active',
    colorTag: '#10b981',
    createdAt: '2026-01-10'
  },
  {
    id: 'land_02',
    name: 'South River Valley B',
    sizeInAcres: 32.0,
    soilType: 'Alluvial',
    ownershipStatus: 'owned',
    coordinates: '44.9385° N, 123.0410° W',
    notes: 'Adjacent to irrigation canal. Rich alluvial silt, prime for vegetable and cash crops.',
    status: 'active',
    colorTag: '#3b82f6',
    createdAt: '2026-01-12'
  },
  {
    id: 'land_03',
    name: 'East Terrace Ridge',
    sizeInAcres: 28.0,
    soilType: 'Clay',
    ownershipStatus: 'leased',
    leaseCostPerYear: 5200,
    coordinates: '44.9470° N, 123.0280° W',
    notes: 'Leased 5-year contract. Slight slope, terraced beds with drip irrigation.',
    status: 'active',
    colorTag: '#f59e0b',
    createdAt: '2026-02-01'
  },
  {
    id: 'land_04',
    name: 'Sun Valley High Tunnel',
    sizeInAcres: 12.5,
    soilType: 'Black Soil',
    ownershipStatus: 'owned',
    coordinates: '44.9410° N, 123.0330° W',
    notes: 'Controlled environment tunnels and berry patch with automated fertigation.',
    status: 'active',
    colorTag: '#8b5cf6',
    createdAt: '2026-02-15'
  }
];

export const initialCrops: Crop[] = [
  {
    id: 'crop_01',
    name: 'Golden Bantam Sweet Corn',
    variety: 'Hybrid SuperSweet',
    fieldId: 'land_01',
    sowingDate: '2026-04-15',
    expectedHarvestDate: '2026-08-30',
    area: 25.0,
    status: 'growing',
    growthStage: 'Ripening',
    expectedYieldQuantity: 32,
    expectedYieldUnit: 'tons',
    estimatedRevenue: 19200,
    notes: 'Tasseling completed smoothly, ears filling out with high kernel count.',
    createdAt: '2026-04-10'
  },
  {
    id: 'crop_02',
    name: 'Roma VF Tomatoes',
    variety: 'San Marzano Bush',
    fieldId: 'land_02',
    sowingDate: '2026-05-01',
    expectedHarvestDate: '2026-09-10',
    area: 18.0,
    status: 'growing',
    growthStage: 'Flowering',
    expectedYieldQuantity: 24,
    expectedYieldUnit: 'tons',
    estimatedRevenue: 31000,
    notes: 'Heavy flower cluster set, regular calcium-foliar feed scheduled to prevent blossom end rot.',
    createdAt: '2026-04-20'
  },
  {
    id: 'crop_03',
    name: 'Hard Red Winter Wheat',
    variety: 'Norwest Duet',
    fieldId: 'land_01',
    sowingDate: '2025-10-20',
    expectedHarvestDate: '2026-07-25',
    actualHarvestDate: '2026-07-28',
    area: 20.5,
    status: 'harvested',
    growthStage: 'Ready for Harvest',
    expectedYieldQuantity: 30,
    expectedYieldUnit: 'tons',
    estimatedRevenue: 15600,
    notes: 'Early summer harvest exceeded targets with 13.8% protein content.',
    createdAt: '2025-10-15'
  },
  {
    id: 'crop_04',
    name: 'Organic Soybeans',
    variety: 'Asgrow 24X0',
    fieldId: 'land_03',
    sowingDate: '2026-05-18',
    expectedHarvestDate: '2026-10-05',
    area: 28.0,
    status: 'growing',
    growthStage: 'Vegetative',
    expectedYieldQuantity: 28,
    expectedYieldUnit: 'tons',
    estimatedRevenue: 18500,
    notes: 'Good nodulation on roots, weed suppression via cover crop mulch.',
    createdAt: '2026-05-10'
  },
  {
    id: 'crop_05',
    name: 'Ever-bearing Strawberries',
    variety: 'Albion Premium',
    fieldId: 'land_04',
    sowingDate: '2026-03-20',
    expectedHarvestDate: '2026-09-30',
    area: 8.0,
    status: 'growing',
    growthStage: 'Ripening',
    expectedYieldQuantity: 12000,
    expectedYieldUnit: 'kg',
    estimatedRevenue: 42000,
    notes: 'High-value crop, picked twice weekly for local farmer markets and restaurants.',
    createdAt: '2026-03-10'
  }
];

export const initialExpenses: Expense[] = [
  {
    id: 'exp_01',
    category: 'seeds',
    amount: 3200,
    date: '2026-04-05',
    fieldId: 'land_01',
    cropId: 'crop_01',
    paymentMethod: 'bank_transfer',
    note: 'Certified organic hybrid sweet corn seed lot #4912',
    receiptName: 'agriseed_invoice_0405.pdf',
    createdAt: '2026-04-05'
  },
  {
    id: 'exp_02',
    category: 'fertilizer',
    amount: 1850,
    date: '2026-04-22',
    fieldId: 'land_01',
    cropId: 'crop_01',
    paymentMethod: 'card',
    note: 'Organic NPK 10-10-10 starter blend 50 bags',
    receiptName: 'nutri_chem_inv.pdf',
    createdAt: '2026-04-22'
  },
  {
    id: 'exp_03',
    category: 'seeds',
    amount: 2100,
    date: '2026-04-28',
    fieldId: 'land_02',
    cropId: 'crop_02',
    paymentMethod: 'card',
    note: 'San Marzano Bush tomato seedlings 12,000 plugs',
    createdAt: '2026-04-28'
  },
  {
    id: 'exp_04',
    category: 'fuel',
    amount: 980,
    date: '2026-05-15',
    fieldId: 'land_03',
    paymentMethod: 'card',
    note: 'Off-road tractor diesel 350 Gallons for land prep and sowing',
    createdAt: '2026-05-15'
  },
  {
    id: 'exp_05',
    category: 'irrigation',
    amount: 640,
    date: '2026-06-02',
    fieldId: 'land_04',
    cropId: 'crop_05',
    paymentMethod: 'bank_transfer',
    note: 'Drip line emitter replacements and solenoid repair',
    createdAt: '2026-06-02'
  },
  {
    id: 'exp_06',
    category: 'labor',
    amount: 2400,
    date: '2026-06-30',
    paymentMethod: 'bank_transfer',
    note: 'June payroll for full-time field staff and tractor operators',
    createdAt: '2026-06-30'
  },
  {
    id: 'exp_07',
    category: 'labor',
    amount: 2850,
    date: '2026-07-31',
    paymentMethod: 'bank_transfer',
    note: 'July payroll including wheat harvesting crew hours',
    createdAt: '2026-07-31'
  },
  {
    id: 'exp_08',
    category: 'equipment',
    amount: 1420,
    date: '2026-07-12',
    fieldId: 'land_01',
    cropId: 'crop_03',
    paymentMethod: 'bank_transfer',
    note: 'Combine harvester header servicing and blade sharpening',
    createdAt: '2026-07-12'
  },
  {
    id: 'exp_09',
    category: 'fertilizer',
    amount: 1200,
    date: '2026-08-04',
    fieldId: 'land_02',
    cropId: 'crop_02',
    paymentMethod: 'card',
    note: 'Liquid Potassium & Calcium foliar formulation',
    createdAt: '2026-08-04'
  },
  {
    id: 'exp_10',
    category: 'fuel',
    amount: 750,
    date: '2026-08-14',
    fieldId: 'land_01',
    paymentMethod: 'card',
    note: 'Monthly diesel refill for pumps and delivery truck',
    createdAt: '2026-08-14'
  }
];

export const initialFertilizers: Fertilizer[] = [
  {
    id: 'fert_01',
    name: 'Organic NPK 10-10-10 Pellet',
    category: 'organic',
    quantity: 1250,
    unit: 'kg',
    cost: 1850,
    dateApplied: '2026-04-22',
    fieldId: 'land_01',
    cropId: 'crop_01',
    applicationMethod: 'broadcasting',
    nextApplicationDate: '2026-06-15',
    appliedBy: 'Mateo Ortiz',
    notes: 'Basal application right before mechanical seed drilling.',
    createdAt: '2026-04-22'
  },
  {
    id: 'fert_02',
    name: 'Liquid Calcium-Boron Chelate',
    category: 'micronutrient',
    quantity: 60,
    unit: 'liters',
    cost: 450,
    dateApplied: '2026-06-20',
    fieldId: 'land_02',
    cropId: 'crop_02',
    applicationMethod: 'foliar spray',
    nextApplicationDate: '2026-08-28',
    appliedBy: 'Elena Cruz',
    notes: 'Applied early morning to enhance blossom set and cell wall firmness.',
    createdAt: '2026-06-20'
  },
  {
    id: 'fert_03',
    name: 'Neem-based Bio-Pesticide & Tonic',
    category: 'bio',
    quantity: 85,
    unit: 'liters',
    cost: 580,
    dateApplied: '2026-07-08',
    fieldId: 'land_04',
    cropId: 'crop_05',
    applicationMethod: 'foliar spray',
    nextApplicationDate: '2026-08-25',
    appliedBy: 'Sarah Jenkins',
    notes: 'Preventative application for spider mites and fruit mold in strawberries.',
    createdAt: '2026-07-08'
  },
  {
    id: 'fert_04',
    name: 'Potassium Nitrate Fertigation Soluble',
    category: 'chemical',
    quantity: 300,
    unit: 'kg',
    cost: 750,
    dateApplied: '2026-08-05',
    fieldId: 'land_02',
    cropId: 'crop_02',
    applicationMethod: 'drip/fertigation',
    nextApplicationDate: '2026-09-01',
    appliedBy: 'Mateo Ortiz',
    notes: 'Fed through the main line drip injection for fruit sizing stage.',
    createdAt: '2026-08-05'
  }
];

export const initialIrrigations: Irrigation[] = [
  {
    id: 'irrig_01',
    fieldId: 'land_04',
    cropId: 'crop_05',
    waterSource: 'Drip Network',
    frequency: 'Daily',
    durationMinutes: 45,
    waterUsageLiters: 4800,
    scheduledDate: '2026-08-24',
    scheduledTime: '06:00',
    status: 'scheduled',
    soilMoistureBefore: 38,
    notes: 'Automated morning cycle to keep strawberry root zones cool.',
    createdAt: '2026-08-20'
  },
  {
    id: 'irrig_02',
    fieldId: 'land_02',
    cropId: 'crop_02',
    waterSource: 'Drip Network',
    frequency: 'Every 2 Days',
    durationMinutes: 90,
    waterUsageLiters: 12500,
    scheduledDate: '2026-08-24',
    scheduledTime: '07:30',
    status: 'scheduled',
    soilMoistureBefore: 42,
    notes: 'Regular tomato drip run along ridge beds.',
    createdAt: '2026-08-21'
  },
  {
    id: 'irrig_03',
    fieldId: 'land_01',
    cropId: 'crop_01',
    waterSource: 'Canal',
    frequency: 'Weekly',
    durationMinutes: 180,
    waterUsageLiters: 45000,
    scheduledDate: '2026-08-22',
    scheduledTime: '05:00',
    status: 'completed',
    completedAt: '2026-08-22 08:15',
    soilMoistureBefore: 30,
    notes: 'Deep furrow soak for corn during ear maturation.',
    createdAt: '2026-08-19'
  },
  {
    id: 'irrig_04',
    fieldId: 'land_03',
    cropId: 'crop_04',
    waterSource: 'Sprinkler',
    frequency: 'Weekly',
    durationMinutes: 120,
    waterUsageLiters: 28000,
    scheduledDate: '2026-08-25',
    scheduledTime: '17:00',
    status: 'scheduled',
    soilMoistureBefore: 35,
    notes: 'Overhead pivot sprinkler cycle for soybean terrace.',
    createdAt: '2026-08-20'
  }
];

export const initialHarvests: Harvest[] = [
  {
    id: 'harv_01',
    cropId: 'crop_03',
    fieldId: 'land_01',
    harvestDate: '2026-07-28',
    quantity: 31.8,
    unit: 'tons',
    qualityGrade: 'Grade A (Premium)',
    soldQuantity: 31.8,
    salePricePerUnit: 520,
    totalRevenue: 16536,
    buyerName: 'Cascade Grain Cooperative',
    storageLocation: 'Central Silo 01',
    notes: 'Exceeded yield target by 6%. Grade A milling standard.',
    createdAt: '2026-07-28'
  },
  {
    id: 'harv_02',
    cropId: 'crop_05',
    fieldId: 'land_04',
    harvestDate: '2026-07-15',
    quantity: 2400,
    unit: 'kg',
    qualityGrade: 'Grade A (Premium)',
    soldQuantity: 2400,
    salePricePerUnit: 4.5,
    totalRevenue: 10800,
    buyerName: 'Portland Organic Farmers Market & Local Grocers',
    storageLocation: 'Cold Room B',
    notes: 'First flush berry harvest, supreme sugar brix reading 13.5.',
    createdAt: '2026-07-15'
  },
  {
    id: 'harv_03',
    cropId: 'crop_05',
    fieldId: 'land_04',
    harvestDate: '2026-08-10',
    quantity: 3100,
    unit: 'kg',
    qualityGrade: 'Grade A (Premium)',
    soldQuantity: 3000,
    salePricePerUnit: 4.2,
    totalRevenue: 12600,
    buyerName: 'Willamette Berry Wholesale Distributors',
    storageLocation: 'Cold Room B',
    notes: 'Mid-summer picking cycle, high customer demand.',
    createdAt: '2026-08-10'
  }
];

export const initialWorkers: Worker[] = [
  {
    id: 'wrk_01',
    name: 'Mateo Ortiz',
    role: 'Supervisor',
    phone: '+1 (503) 555-0144',
    wageType: 'monthly',
    wageRate: 3800,
    dailyWage: 150,
    paymentType: 'monthly',
    joinDate: '2024-03-01',
    joinedDate: '2024-03-01',
    status: 'active',
    emergencyContact: 'Maria Ortiz: +1 (503) 555-0149',
    notes: 'Leads field crew, manages equipment maintenance and chemical applications.',
    createdAt: '2024-03-01'
  },
  {
    id: 'wrk_02',
    name: 'Elena Cruz',
    role: 'Agronomist',
    phone: '+1 (503) 555-0182',
    wageType: 'monthly',
    wageRate: 4200,
    dailyWage: 165,
    paymentType: 'monthly',
    joinDate: '2024-06-15',
    joinedDate: '2024-06-15',
    status: 'active',
    emergencyContact: 'Carlos Cruz: +1 (503) 555-0183',
    notes: 'Oversees soil nutrition, scouting, IPM spray schedules, and crop rotation.',
    createdAt: '2024-06-15'
  },
  {
    id: 'wrk_03',
    name: 'Darius Vance',
    role: 'Tractor Operator',
    phone: '+1 (503) 555-0291',
    wageType: 'daily',
    wageRate: 140,
    dailyWage: 140,
    paymentType: 'daily',
    joinDate: '2025-02-10',
    joinedDate: '2025-02-10',
    status: 'active',
    emergencyContact: 'Linda Vance: +1 (503) 555-0292',
    notes: 'Operates John Deere 8R and combine harvester; seed drilling precision specialist.',
    createdAt: '2025-02-10'
  },
  {
    id: 'wrk_04',
    name: 'Sarah Jenkins',
    role: 'Irrigation Specialist',
    phone: '+1 (503) 555-0377',
    wageType: 'daily',
    wageRate: 130,
    dailyWage: 130,
    paymentType: 'daily',
    joinDate: '2025-04-01',
    joinedDate: '2025-04-01',
    status: 'active',
    emergencyContact: 'Paul Jenkins: +1 (503) 555-0379',
    notes: 'Handles canal pump stations, high tunnel micro-irrigation, and moisture probes.',
    createdAt: '2025-04-01'
  },
  {
    id: 'wrk_05',
    name: 'Lucas Campbell',
    role: 'Farm Laborer',
    phone: '+1 (503) 555-0419',
    wageType: 'daily',
    wageRate: 110,
    dailyWage: 110,
    paymentType: 'daily',
    joinDate: '2026-05-01',
    joinedDate: '2026-05-01',
    status: 'active',
    notes: 'Harvesting, pruning, and weed management crew member.',
    createdAt: '2026-05-01'
  }
];

export const initialAttendances: Attendance[] = [
  { id: 'att_01', workerId: 'wrk_01', date: '2026-08-23', status: 'present', hoursWorked: 8, createdAt: '2026-08-23' },
  { id: 'att_02', workerId: 'wrk_02', date: '2026-08-23', status: 'present', hoursWorked: 8, createdAt: '2026-08-23' },
  { id: 'att_03', workerId: 'wrk_03', date: '2026-08-23', status: 'present', hoursWorked: 9, notes: 'Overtime land prep', createdAt: '2026-08-23' },
  { id: 'att_04', workerId: 'wrk_04', date: '2026-08-23', status: 'present', hoursWorked: 8, createdAt: '2026-08-23' },
  { id: 'att_05', workerId: 'wrk_05', date: '2026-08-23', status: 'present', hoursWorked: 8, createdAt: '2026-08-23' },
  
  { id: 'att_06', workerId: 'wrk_01', date: '2026-08-22', status: 'present', hoursWorked: 8, createdAt: '2026-08-22' },
  { id: 'att_07', workerId: 'wrk_02', date: '2026-08-22', status: 'present', hoursWorked: 8, createdAt: '2026-08-22' },
  { id: 'att_08', workerId: 'wrk_03', date: '2026-08-22', status: 'present', hoursWorked: 8, createdAt: '2026-08-22' },
  { id: 'att_09', workerId: 'wrk_04', date: '2026-08-22', status: 'present', hoursWorked: 8, createdAt: '2026-08-22' },
  { id: 'att_10', workerId: 'wrk_05', date: '2026-08-22', status: 'half_day', hoursWorked: 4, notes: 'Doctor appointment', createdAt: '2026-08-22' }
];

export const initialPayments: Payment[] = [
  {
    id: 'pay_01',
    workerId: 'wrk_01',
    amount: 3800,
    paymentDate: '2026-07-31',
    date: '2026-07-31',
    type: 'wage',
    note: 'July monthly base salary',
    notes: 'July monthly base salary',
    paymentMethod: 'bank_transfer',
    status: 'paid',
    createdAt: '2026-07-31'
  },
  {
    id: 'pay_02',
    workerId: 'wrk_02',
    amount: 4200,
    paymentDate: '2026-07-31',
    date: '2026-07-31',
    type: 'wage',
    note: 'July monthly base salary',
    notes: 'July monthly base salary',
    paymentMethod: 'bank_transfer',
    status: 'paid',
    createdAt: '2026-07-31'
  },
  {
    id: 'pay_03',
    workerId: 'wrk_03',
    amount: 3360,
    paymentDate: '2026-07-31',
    date: '2026-07-31',
    type: 'wage',
    note: 'July 24 work days @ $140/day',
    notes: 'July 24 work days @ $140/day',
    paymentMethod: 'bank_transfer',
    status: 'paid',
    createdAt: '2026-07-31'
  },
  {
    id: 'pay_04',
    workerId: 'wrk_04',
    amount: 2990,
    paymentDate: '2026-07-31',
    date: '2026-07-31',
    type: 'wage',
    note: 'July 23 work days @ $130/day',
    notes: 'July 23 work days @ $130/day',
    paymentMethod: 'bank_transfer',
    status: 'paid',
    createdAt: '2026-07-31'
  },
  {
    id: 'pay_05',
    workerId: 'wrk_05',
    amount: 2200,
    paymentDate: '2026-07-31',
    date: '2026-07-31',
    type: 'wage',
    note: 'July 20 work days @ $110/day',
    notes: 'July 20 work days @ $110/day',
    paymentMethod: 'cash',
    status: 'paid',
    createdAt: '2026-07-31'
  }
];
