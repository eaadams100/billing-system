export interface Drug {
  id: string;
  name: string;
  brand: string;
  dosage: string;
  form: string;
  unitPrice: number;
  stockQty: number;
  expiryDate: string;
  category: string;
}

export interface Service {
  id: string;
  name: string;
  department: string;
  description: string;
  price: number;
  duration: string;
}

export interface Account {
  id: string;
  patientName: string;
  patientId: string;
  status: 'Paid' | 'Unpaid' | 'Partial';
  totalAmount: number;
  lastUpdated: string;
  services: string[];
  drugs: string[];
}

export const mockDrugs: Drug[] = [
  {
    id: 'DRG001',
    name: 'Amoxicillin',
    brand: 'Amoxil',
    dosage: '500mg',
    form: 'Capsule',
    unitPrice: 2.50,
    stockQty: 500,
    expiryDate: '2025-12-31',
    category: 'Antibiotic',
  },
  {
    id: 'DRG002',
    name: 'Ibuprofen',
    brand: 'Advil',
    dosage: '400mg',
    form: 'Tablet',
    unitPrice: 1.20,
    stockQty: 800,
    expiryDate: '2025-08-15',
    category: 'Pain Relief',
  },
  {
    id: 'DRG003',
    name: 'Lisinopril',
    brand: 'Prinivil',
    dosage: '10mg',
    form: 'Tablet',
    unitPrice: 3.75,
    stockQty: 350,
    expiryDate: '2026-03-20',
    category: 'Cardiovascular',
  },
  {
    id: 'DRG004',
    name: 'Metformin',
    brand: 'Glucophage',
    dosage: '850mg',
    form: 'Tablet',
    unitPrice: 4.20,
    stockQty: 600,
    expiryDate: '2025-11-10',
    category: 'Diabetes',
  },
  {
    id: 'DRG005',
    name: 'Omeprazole',
    brand: 'Prilosec',
    dosage: '20mg',
    form: 'Capsule',
    unitPrice: 2.90,
    stockQty: 450,
    expiryDate: '2025-09-05',
    category: 'Gastrointestinal',
  },
];

export const mockServices: Service[] = [
  {
    id: 'SRV001',
    name: 'General Consultation',
    department: 'General Medicine',
    description: 'Initial consultation with general physician',
    price: 50.00,
    duration: '30 minutes',
  },
  {
    id: 'SRV002',
    name: 'Blood Test - Complete Panel',
    department: 'Laboratory',
    description: 'Comprehensive blood test including CBC, metabolic panel',
    price: 120.00,
    duration: '15 minutes',
  },
  {
    id: 'SRV003',
    name: 'X-Ray Chest',
    department: 'Radiology',
    description: 'Chest X-ray imaging',
    price: 85.00,
    duration: '20 minutes',
  },
  {
    id: 'SRV004',
    name: 'ECG',
    department: 'Cardiology',
    description: 'Electrocardiogram test',
    price: 75.00,
    duration: '25 minutes',
  },
  {
    id: 'SRV005',
    name: 'Physical Therapy Session',
    department: 'Physiotherapy',
    description: 'One-on-one physical therapy session',
    price: 95.00,
    duration: '45 minutes',
  },
];

export const mockAccounts: Account[] = [
  {
    id: 'ACC001',
    patientName: 'John Smith',
    patientId: 'PAT12345',
    status: 'Paid',
    totalAmount: 275.50,
    lastUpdated: '2025-10-20',
    services: ['SRV001', 'SRV002'],
    drugs: ['DRG001', 'DRG002'],
  },
  {
    id: 'ACC002',
    patientName: 'Emily Davis',
    patientId: 'PAT12346',
    status: 'Unpaid',
    totalAmount: 485.00,
    lastUpdated: '2025-10-22',
    services: ['SRV003', 'SRV004'],
    drugs: ['DRG003', 'DRG004'],
  },
  {
    id: 'ACC003',
    patientName: 'Michael Brown',
    patientId: 'PAT12347',
    status: 'Partial',
    totalAmount: 195.90,
    lastUpdated: '2025-10-21',
    services: ['SRV005'],
    drugs: ['DRG005'],
  },
  {
    id: 'ACC004',
    patientName: 'Sarah Wilson',
    patientId: 'PAT12348',
    status: 'Paid',
    totalAmount: 170.00,
    lastUpdated: '2025-10-19',
    services: ['SRV001', 'SRV004'],
    drugs: ['DRG002'],
  },
];
