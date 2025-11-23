// انواع اصلی سیستم

export interface Patient {
  id: string;
  name: string;
  phone: string;
  nationalId: string;
  doctor: string;
  affectedLimb: string;
  insuranceBasic: InsuranceType;
  insuranceComplementary: ComplementaryInsuranceType;
  totalSessions: number;
  completedSessions: number;
  status: 'active' | 'completed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

export interface Session {
  id: string;
  patientId: string;
  patientName: string;
  description: string;
  date: Date;
  duration: number; // مدت زمان به دقیقه
  type: SessionType;
  status: 'completed' | 'scheduled' | 'cancelled';
  notes?: string;
  createdAt: Date;
}

export interface DashboardStats {
  totalPatients: number;
  totalSessions: number;
  activePatients: number;
  sessionsToday: number;
  monthlyGrowth: number;
  satisfactionRate: number;
  revenue: number;
}

// انواع بیمه
export type InsuranceType = 
  | 'social_security' 
  | 'health' 
  | 'armed_forces' 
  | 'none';

export type ComplementaryInsuranceType =
  | 'kosar'
  | 'iran'
  | 'alborz'
  | 'mihan'
  | 'moalem'
  | 'ma'
  | 'razi'
  | 'novin'
  | 'asia'
  | 'karafarin'
  | 'dana'
  | 'none';

// انواع جلسات
export type SessionType =
  | 'electrotherapy'
  | 'exercise'
  | 'manual_therapy'
  | 'massage'
  | 'assessment'
  | 'other';

// انواع فرم‌ها
export interface PatientFormData {
  name: string;
  phone: string;
  nationalId: string;
  doctor: string;
  affectedLimb: string;
  insuranceBasic: InsuranceType;
  insuranceComplementary: ComplementaryInsuranceType;
  totalSessions: number;
}

export interface SessionFormData {
  patientId: string;
  description: string;
  date: string; // ISO string
  duration: number;
  type: SessionType;
  notes?: string;
}

// انواع API Response
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// انواع فیلترها
export interface PatientFilter {
  status?: 'active' | 'completed' | 'cancelled';
  doctor?: string;
  insurance?: InsuranceType;
  search?: string;
}

export interface SessionFilter {
  status?: 'completed' | 'scheduled' | 'cancelled';
  type?: SessionType;
  dateFrom?: Date;
  dateTo?: Date;
  search?: string;
}

// نوع برای نمایش جلسات در لیست
export interface SessionWithPatient extends Session {
  patient: {
    name: string;
    phone: string;
    doctor: string;
  };
}

// انواع فیلتر برای جلسات
export interface SessionFilters {
  patientId?: string;
  type?: SessionType;
  status?: Session['status'];
  dateFrom?: string;
  dateTo?: string;
}

// انواع برای چارت‌ها و گزارشات
export interface MonthlyStats {
  month: string;
  patients: number;
  sessions: number;
  revenue: number;
}

export interface DoctorStats {
  doctor: string;
  patientCount: number;
  sessionCount: number;
  satisfactionRate: number;
}

// انواع برای تنظیمات سیستم
export interface ClinicSettings {
  clinicName: string;
  address: string;
  phone: string;
  workingHours: string;
  sessionPrices: {
    electrotherapy: number;
    exercise: number;
    manual_therapy: number;
    massage: number;
    assessment: number;
    other: number;
  };
}