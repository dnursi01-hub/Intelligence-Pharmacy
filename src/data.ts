import { 
  PatientSession, 
  ChatMessage, 
  PrescriptionItem, 
  QueueEntry, 
  RBACMatrixRow, 
  RBACUser, 
  StockItem, 
  SubstitutionCandidate,
  ProcurementOrder
} from './types';

export const initialPatientSessions: PatientSession[] = [
  {
    id: '1',
    name: 'Budi Santoso',
    rm: '88-23-41',
    status: 'LIVE',
    topic: 'Drug Inquiry',
    age: 65,
    gender: 'Male',
    allergies: ['PENICILLIN', 'SULFA'],
    diagnoses: ['DM Type 2', 'Atrial Fibrillation'],
    vitals: {
      hbA1c: '7.8% ↑',
      creatinine: '1.1 mg/dL',
      bp: '135/85 mmHg'
    }
  },
  {
    id: '2',
    name: 'Siti Aminah',
    rm: '45-12-09',
    status: 'COMPLETED',
    topic: 'Queue Check',
    age: 42,
    gender: 'Female',
    allergies: ['ASPIRIN'],
    diagnoses: ['Hypertension', 'Dyslipidemia'],
    vitals: {
      hbA1c: '5.6%',
      creatinine: '0.8 mg/dL',
      bp: '120/80 mmHg'
    }
  },
  {
    id: '3',
    name: 'Andi Wijaya',
    rm: '31-90-55',
    status: 'ESCALATED',
    topic: 'Complex Scheduling',
    age: 58,
    gender: 'Male',
    allergies: [],
    diagnoses: ['Coronary Artery Disease'],
    vitals: {
      hbA1c: '6.2%',
      creatinine: '1.4 mg/dL ↑',
      bp: '142/90 mmHg ↑'
    }
  }
];

export const initialTranscripts: Record<string, ChatMessage[]> = {
  '1': [
    {
      id: 'msg-1',
      sender: 'PATIENT',
      content: 'Selamat pagi, saya ingin tanya dosis Amoxicillin yang harus saya minum.',
      time: '09:41:02',
      intent: 'drug_dosage_inquiry',
      confidence: 99
    },
    {
      id: 'msg-2',
      sender: 'COPILOT',
      content: 'Selamat pagi Bapak Budi. Berdasarkan resep Anda, Amoxicillin 500mg diminum tiga kali sehari setelah makan. Apakah ada yang lain?',
      time: '09:41:05',
      status: 'Success'
    },
    {
      id: 'msg-3',
      sender: 'STREAMING',
      content: 'Berapa dosis Amoxicillin yang harus saya minum setiap hari?',
      time: '09:41:12'
    }
  ],
  '2': [
    {
      id: 'msg-siti-1',
      sender: 'PATIENT',
      content: 'Halo, saya mau cek nomor antrean obat saya yang resep dari klinik spesialis jantung.',
      time: '10:15:30',
      intent: 'queue_status_check',
      confidence: 95
    },
    {
      id: 'msg-siti-2',
      sender: 'COPILOT',
      content: 'Halo Ibu Siti. Antrean resep obat jantung Anda sedang dalam proses verifikasi akhir. Nomor antrean Anda adalah A-24, estimasi siap dalam 10 menit.',
      time: '10:15:45',
      status: 'Success'
    }
  ],
  '3': [
    {
      id: 'msg-andi-1',
      sender: 'PATIENT',
      content: 'Saya mau menjadwalkan ulang pengambilan obat rutin saya yang bertabrakan dengan jadwal fisioterapi.',
      time: '11:02:11',
      intent: 'rescheduling',
      confidence: 88
    },
    {
      id: 'msg-andi-2',
      sender: 'COPILOT',
      content: 'Jadwal pengambilan obat rutin Anda dapat dialihkan ke hari Kamis pagi pukul 09:00 atau sore pukul 15:00. Mana yang lebih nyaman?',
      time: '11:02:40',
      status: 'Success'
    },
    {
      id: 'msg-andi-3',
      sender: 'PATIENT',
      content: 'Waduh, kalau hari Kamis saya ada ujian dinas, apakah bisa dialihkan ke hari Sabtu saja?',
      time: '11:03:00'
    }
  ]
};

export const defaultPrescriptionItems: PrescriptionItem[] = [
  {
    id: 'p1',
    medication: 'Amlodipine',
    class: 'Calcium Channel Blocker',
    dosage: '5mg',
    schedule: '1-0-0'
  },
  {
    id: 'p2',
    medication: 'Metformin',
    class: 'Biguanide',
    dosage: '500mg',
    schedule: '1-1-1'
  },
  {
    id: 'p3',
    medication: 'Atorvastatin',
    class: 'Statin',
    dosage: '20mg',
    schedule: '0-0-1'
  },
  {
    id: 'p4',
    medication: 'Aspirin',
    class: 'Antiplatelet',
    dosage: '81mg',
    schedule: '1-0-0',
    flagged: true
  },
  {
    id: 'p5',
    medication: 'Warfarin',
    class: 'Anticoagulant',
    dosage: '2mg',
    schedule: '0-0-1',
    flagged: true
  }
];

export const initialQueueEntries: QueueEntry[] = [
  {
    rxId: 'RX-88421',
    patientName: 'Elena Rodriguez',
    medication: 'Metformin 500mg',
    status: 'PROCESSING',
    priority: 'KRITIS',
    agentPhase: 'Validation',
    progressBar: true,
    progressValue: 75,
    eta: '04:20'
  },
  {
    rxId: 'RX-88419',
    patientName: 'Mark Thompson',
    medication: 'Lisinopril 10mg',
    status: 'AWAITING REVIEW',
    priority: 'TINGGI',
    agentPhase: 'Pharmacist Check',
    eta: '12:15'
  },
  {
    rxId: 'RX-88418',
    patientName: 'Sarah Jenkins',
    medication: 'Amoxicillin 250mg',
    status: 'READY',
    priority: 'NORMAL',
    agentPhase: 'Finalized',
    eta: 'Ready'
  },
  {
    rxId: 'RX-88415',
    patientName: 'David Wilson',
    medication: 'Lipitor 20mg',
    status: 'OCR SCAN',
    priority: 'NORMAL',
    agentPhase: 'OCR Analysis',
    progressBar: true,
    progressValue: 40,
    eta: '18:45'
  }
];

export const initialRBACMatrix: RBACMatrixRow[] = [
  {
    resource: 'Patient Data',
    description: 'PII & PHI Records',
    pharmacist: 'Full Write',
    admin: 'View Only',
    auditor: 'View Only',
    nurse: 'No Access'
  },
  {
    resource: 'Prescription/Diagnosis',
    description: 'Clinical Orders',
    pharmacist: 'Full Write',
    admin: 'No Access',
    auditor: 'View Only',
    nurse: 'View Only'
  },
  {
    resource: 'Audit Logs',
    description: 'Access History',
    pharmacist: 'View Only',
    admin: 'Full Write',
    auditor: 'Full Write',
    nurse: 'No Access'
  }
];

export const initialRBACUsers: RBACUser[] = [
  {
    id: 'user-budi',
    name: 'Dr. Budi Santoso',
    email: 'budi.santoso@pharmacore.ai',
    role: 'Doctor',
    department: 'Cardiology',
    time: 'Today, 10:15 AM',
    active: true,
    status: 'NORMAL'
  },
  {
    id: 'user-sarah',
    name: 'Dr. Sarah Chen',
    email: 'sarah.chen@pharmacore.ai',
    role: 'Lead Pharmacist',
    department: 'Central Pharmacy',
    time: 'Today, 08:00 AM',
    active: true,
    status: 'NORMAL'
  },
  {
    id: 'user-andrea',
    name: 'Andrea Lee',
    email: 'andrea.lee@pharmacore.ai',
    role: 'Clinical Auditor',
    department: 'Compliance',
    time: 'Yesterday, 04:30 PM',
    active: true,
    status: 'NORMAL'
  }
];

export const initialStockItems: StockItem[] = [
  {
    id: 'st-1',
    medication: 'Atorvastatin',
    dosage: '20mg',
    form: 'Statin • Tab',
    category: 'Cardiovascular',
    coverage: 'FORNAS',
    stockLevel: 1420,
    status: 'NORMAL'
  },
  {
    id: 'st-2',
    medication: 'Amoxicillin',
    dosage: '500mg',
    form: 'Penicillin • Cap',
    category: 'Anti-Infective',
    coverage: 'FORNAS',
    stockLevel: 0,
    status: 'KRITIS',
    starred: true
  },
  {
    id: 'st-3',
    medication: 'Metformin',
    dosage: '850mg',
    form: 'Biguanide • Tab',
    category: 'Antidiabetic',
    coverage: 'FORNAS',
    stockLevel: 45,
    status: 'TINGGI'
  },
  {
    id: 'st-4',
    medication: 'Lisinopril',
    dosage: '10mg',
    form: 'ACE Inhibitor • Tab',
    category: 'Cardiovascular',
    coverage: 'FORNAS',
    stockLevel: 890,
    status: 'NORMAL'
  },
  {
    id: 'st-5',
    medication: 'Warfarin',
    dosage: '5mg',
    form: 'Anticoagulant • Tab',
    category: 'Hematologic',
    coverage: 'FORNAS',
    stockLevel: 2,
    status: 'KRITIS'
  }
];

export const substitutionCandidates: SubstitutionCandidate[] = [
  {
    id: 'sub-1',
    medication: 'Cefadroxil 500mg',
    matchPercentage: 98,
    inStock: 2100,
    leadTime: 'Ready Now',
    indication: 'Broad Spectrum',
    halfLifeOriginal: '1.5h',
    halfLifeSubstituted: '1.1h',
    riskAlert: 'Check cross-reactivity if penicillin allergy is severe (Anaphylaxis).'
  },
  {
    id: 'sub-2',
    medication: 'Azithromycin 500mg',
    matchPercentage: 72,
    inStock: 450,
    leadTime: 'Ready Now',
    indication: 'Macrolide Antibiotic',
    halfLifeOriginal: '1.5h',
    halfLifeSubstituted: '68h',
    riskAlert: 'Monitor QTc interval if patient has pre-existing arrhythmia.'
  }
];

export const initialProcurementOrders: ProcurementOrder[] = [
  {
    id: 'REQ-24-081',
    medication: 'Amoxicillin 500mg',
    quantity: '5,000 units',
    source: 'AI Auto-Order',
    sourceDetail: 'Critical stock triggers auto-allocation',
    priority: 'CITO',
    status: 'Sent to Procurement',
    timestamp: 'Today, 08:30'
  },
  {
    id: 'REQ-24-079',
    medication: 'Metformin 850mg',
    quantity: '2,000 units',
    source: 'Staff Manual',
    sourceDetail: 'Low stock alert threshold breached',
    priority: 'Standard',
    status: 'Awaiting Approval',
    timestamp: 'Yesterday, 14:15'
  },
  {
    id: 'REQ-24-075',
    medication: 'Lisinopril 10mg',
    quantity: '1,000 units',
    source: 'AI Auto-Order',
    sourceDetail: 'Optimized economic batch quantity',
    priority: 'Standard',
    status: 'Drafting',
    timestamp: 'Jan 12, 10:00'
  }
];

