export interface PatientSession {
  id: string;
  name: string;
  rm: string;
  status: 'LIVE' | 'COMPLETED' | 'ESCALATED';
  topic: string;
  age?: number;
  gender?: 'Male' | 'Female';
  allergies?: string[];
  diagnoses?: string[];
  vitals?: {
    hbA1c?: string;
    creatinine?: string;
    bp?: string;
  };
}

export interface ChatMessage {
  id: string;
  sender: 'PATIENT' | 'COPILOT' | 'STREAMING';
  content: string;
  time: string;
  intent?: string;
  confidence?: number;
  status?: 'Success' | 'Warning' | 'Error';
}

export interface PrescriptionItem {
  id: string;
  medication: string;
  class: string;
  dosage: string;
  schedule: string;
  flagged?: boolean;
}

export interface QueueEntry {
  rxId: string;
  patientName: string;
  medication: string;
  status: 'PROCESSING' | 'AWAITING REVIEW' | 'READY' | 'OCR SCAN';
  priority: 'KRITIS' | 'TINGGI' | 'NORMAL';
  agentPhase: string;
  progressBar?: boolean;
  progressValue?: number;
  eta: string;
}

export interface RBACMatrixRow {
  resource: string;
  description: string;
  pharmacist: 'Full Write' | 'View Only' | 'No Access';
  admin: 'Full Write' | 'View Only' | 'No Access';
  auditor: 'Full Write' | 'View Only' | 'No Access';
  nurse: 'Full Write' | 'View Only' | 'No Access';
}

export interface RBACUser {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  time: string;
  active: boolean;
  status: 'NORMAL' | 'SUSPICIOUS' | 'AUDITED';
}

export interface StockItem {
  id: string;
  medication: string;
  dosage: string;
  form: string;
  category: string;
  coverage: string;
  stockLevel: number;
  status: 'NORMAL' | 'KRITIS' | 'TINGGI';
  starred?: boolean;
}

export interface SubstitutionCandidate {
  id: string;
  medication: string;
  matchPercentage: number;
  inStock: number;
  leadTime: string;
  indication: string;
  halfLifeOriginal: string;
  halfLifeSubstituted: string;
  riskAlert: string;
}

export interface ProcurementOrder {
  id: string;
  medication: string;
  quantity: string;
  source: 'AI Auto-Order' | 'Staff Manual';
  sourceDetail: string;
  priority: 'CITO' | 'Standard';
  status: 'Sent to Procurement' | 'Awaiting Approval' | 'Drafting' | 'Approved' | 'Delivered';
  timestamp: string;
}
