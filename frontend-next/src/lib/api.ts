import axios from 'axios'
import { 
  Patient, 
  Session, 
  DashboardStats,
  PatientFormData,
  SessionFormData,
  ApiResponse,
  PaginatedResponse 
} from '@/types'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
})

// Interceptor برای مدیریت خطاها
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error)
    return Promise.reject(error)
  }
)

// بیماران
export const patientAPI = {
  // دریافت همه بیماران
  getAll: (filters?: any) => 
    api.get<ApiResponse<PaginatedResponse<Patient>>>('/patients', { params: filters }),
  
  // دریافت بیمار بر اساس ID
  getById: (id: string) => 
    api.get<ApiResponse<Patient>>(`/patients/${id}`),
  
  // ایجاد بیمار جدید
  create: (data: PatientFormData) => 
    api.post<ApiResponse<Patient>>('/patients', data),
  
  // به‌روزرسانی بیمار
  update: (id: string, data: Partial<PatientFormData>) => 
    api.put<ApiResponse<Patient>>(`/patients/${id}`, data),
  
  // حذف بیمار
  delete: (id: string) => 
    api.delete<ApiResponse<void>>(`/patients/${id}`),
  
  // جستجوی بیماران
  search: (query: string) => 
    api.get<ApiResponse<Patient[]>>(`/patients/search?q=${query}`)
}

// جلسات
export const sessionAPI = {
  // دریافت همه جلسات
  getAll: (filters?: any) => 
    api.get<ApiResponse<PaginatedResponse<Session>>>('/sessions', { params: filters }),
  
  // دریافت جلسات یک بیمار
  getByPatientId: (patientId: string) => 
    api.get<ApiResponse<Session[]>>(`/sessions/patient/${patientId}`),
  
  // ایجاد جلسه جدید
  create: (data: SessionFormData) => 
    api.post<ApiResponse<Session>>('/sessions', data),
  
  // به‌روزرسانی جلسه
  update: (id: string, data: Partial<SessionFormData>) => 
    api.put<ApiResponse<Session>>(`/sessions/${id}`, data),
  
  // حذف جلسه
  delete: (id: string) => 
    api.delete<ApiResponse<void>>(`/sessions/${id}`),
  
  // دریافت جلسات امروز
  getTodaySessions: () => 
    api.get<ApiResponse<Session[]>>('/sessions/today')
}

// آمار و گزارشات
export const statsAPI = {
  // دریافت آمار کلی
  getDashboardStats: () => 
    api.get<ApiResponse<DashboardStats>>('/stats/dashboard'),
  
  // دریافت آمار ماهانه
  getMonthlyStats: (year?: number, month?: number) => 
    api.get<ApiResponse<any>>('/stats/monthly', { params: { year, month } }),
  
  // دریافت گزارش مالی
  getFinancialReport: (startDate: string, endDate: string) => 
    api.get<ApiResponse<any>>('/stats/financial', { params: { startDate, endDate } })
}

// فایل‌ها
export const fileAPI = {
  // آپلود فایل
  upload: (file: File) => {
    const formData = new FormData()
    formData.append('file', file)
    return api.post<ApiResponse<{ url: string }>>('/files/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  },
  
  // حذف فایل
  delete: (fileUrl: string) => 
    api.delete<ApiResponse<void>>('/files/delete', { data: { url: fileUrl } })
}

export default api