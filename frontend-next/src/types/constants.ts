// مقادیر ثابت سیستم

export const INSURANCE_OPTIONS = [
  { value: 'social_security', label: 'تأمین اجتماعی' },
  { value: 'health', label: 'سلامت' },
  { value: 'armed_forces', label: 'نیروهای مسلح' },
  { value: 'none', label: 'ندارد' }
] as const;

export const COMPLEMENTARY_INSURANCE_OPTIONS = [
  { value: 'kosar', label: 'کوثر' },
  { value: 'iran', label: 'ایران' },
  { value: 'alborz', label: 'البرز' },
  { value: 'mihan', label: 'میهن' },
  { value: 'moalem', label: 'معلم' },
  { value: 'ma', label: 'ما' },
  { value: 'razi', label: 'رازی' },
  { value: 'novin', label: 'نوین' },
  { value: 'asia', label: 'آسیا' },
  { value: 'karafarin', label: 'کارآفرین' },
  { value: 'dana', label: 'دانا' },
  { value: 'none', label: 'ندارد' }
] as const;

export const SESSION_TYPES = [
  { value: 'electrotherapy', label: 'الکتروتراپی' },
  { value: 'exercise', label: 'تمرین درمانی' },
  { value: 'manual_therapy', label: 'درمان دستی' },
  { value: 'massage', label: 'ماساژ' },
  { value: 'assessment', label: 'ارزیابی' },
  { value: 'other', label: 'سایر' }
] as const;

export const SESSION_STATUS_OPTIONS = [
  { value: 'scheduled', label: 'برنامه‌ریزی شده' },
  { value: 'completed', label: 'انجام شده' },
  { value: 'cancelled', label: 'لغو شده' }
] as const;

export const PATIENT_STATUS_OPTIONS = [
  { value: 'active', label: 'فعال' },
  { value: 'completed', label: 'اتمام درمان' },
  { value: 'cancelled', label: 'لغو شده' }
] as const;

export const LIMB_OPTIONS = [
  'شانه راست',
  'شانه چپ',
  'آرنج راست', 
  'آرنج چپ',
  'مچ دست راست',
  'مچ دست چپ',
  'لگن راست',
  'لگن چپ',
  'زانو راست',
  'زانو چپ',
  'مچ پا راست',
  'مچ پا چپ',
  'کمر',
  'گردن',
  'ستون فقرات',
  'Multiple' // برای موارد چند عضوی
] as const;

export const DOCTOR_OPTIONS = [
  'دکتر احمدی',
  'دکتر رضایی',
  'دکتر محمدی',
  'دکتر حسینی',
  'دکتر کریمی',
  'دکتر نوری',
  'دکتر امینی'
] as const;

export const DURATION_OPTIONS = [
  { value: 15, label: '۱۵ دقیقه' },
  { value: 30, label: '۳۰ دقیقه' },
  { value: 45, label: '۴۵ دقیقه' },
  { value: 60, label: '۱ ساعت' },
  { value: 90, label: '۱.۵ ساعت' },
  { value: 120, label: '۲ ساعت' }
] as const;

export const TIME_SLOTS = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
  '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
  '17:00', '17:30', '18:00', '18:30', '19:00', '19:30'
] as const;

// رنگ‌های برای انواع جلسات
export const SESSION_TYPE_COLORS: Record<string, string> = {
  electrotherapy: 'bg-purple-100 text-purple-800 border-purple-200',
  exercise: 'bg-green-100 text-green-800 border-green-200',
  manual_therapy: 'bg-blue-100 text-blue-800 border-blue-200',
  massage: 'bg-orange-100 text-orange-800 border-orange-200',
  assessment: 'bg-red-100 text-red-800 border-red-200',
  other: 'bg-gray-100 text-gray-800 border-gray-200'
};

// رنگ‌های برای وضعیت‌ها
export const STATUS_COLORS: Record<string, string> = {
  active: 'bg-green-100 text-green-800 border-green-200',
  completed: 'bg-blue-100 text-blue-800 border-blue-200',
  cancelled: 'bg-red-100 text-red-800 border-red-200',
  scheduled: 'bg-yellow-100 text-yellow-800 border-yellow-200'
};

// آیکون‌های برای انواع جلسات
export const SESSION_TYPE_ICONS: Record<string, string> = {
  electrotherapy: '⚡',
  exercise: '💪',
  manual_therapy: '👐',
  massage: '🙌',
  assessment: '📊',
  other: '📝'
};

// تنظیمات پیشفرض سیستم
export const DEFAULT_CLINIC_SETTINGS = {
  clinicName: 'کلینیک فیزیوتراپی پیشرو',
  address: 'تهران، خیابان ولیعصر، پلاک ۱۰۰',
  phone: '021-12345678',
  workingHours: 'شنبه تا چهارشنبه: ۸:۰۰ - ۲۰:۰۰\nپنجشنبه: ۸:۰۰ - ۱۴:۰۰',
  sessionPrices: {
    electrotherapy: 150000,
    exercise: 120000,
    manual_therapy: 180000,
    massage: 100000,
    assessment: 200000,
    other: 130000
  }
} as const;

// مقادیر پیشفرض برای فرم‌ها
export const DEFAULT_PATIENT_FORM = {
  name: '',
  phone: '',
  nationalId: '',
  doctor: '',
  affectedLimb: '',
  insuranceBasic: 'none' as const,
  insuranceComplementary: 'none' as const,
  totalSessions: 10
};

export const DEFAULT_SESSION_FORM = {
  patientId: '',
  description: '',
  date: new Date().toISOString().split('T')[0],
  duration: 30,
  type: 'exercise' as const,
  notes: ''
};

// پیام‌های سیستم
export const MESSAGES = {
  SUCCESS: {
    PATIENT_CREATED: 'بیمار با موفقیت ثبت شد',
    PATIENT_UPDATED: 'اطلاعات بیمار با موفقیت به‌روزرسانی شد',
    PATIENT_DELETED: 'بیمار با موفقیت حذف شد',
    SESSION_CREATED: 'جلسه با موفقیت ثبت شد',
    SESSION_UPDATED: 'جلسه با موفقیت به‌روزرسانی شد',
    SESSION_DELETED: 'جلسه با موفقیت حذف شد'
  },
  ERROR: {
    REQUIRED_FIELD: 'این فیلد اجباری است',
    INVALID_PHONE: 'شماره تلفن معتبر نیست',
    INVALID_NATIONAL_ID: 'کد ملی معتبر نیست',
    NETWORK_ERROR: 'خطا در ارتباط با سرور',
    UNAUTHORIZED: 'دسترسی غیرمجاز'
  },
  WARNING: {
    DELETE_PATIENT: 'آیا از حذف این بیمار مطمئن هستید؟',
    DELETE_SESSION: 'آیا از حذف این جلسه مطمئن هستید؟',
    UNSAVED_CHANGES: 'تغییرات ذخیره نشده دارید'
  }
} as const;

// مسیرهای API
export const API_ENDPOINTS = {
  PATIENTS: {
    BASE: '/patients',
    SEARCH: '/patients/search',
    STATS: '/patients/stats'
  },
  SESSIONS: {
    BASE: '/sessions',
    BY_PATIENT: '/sessions/patient',
    TODAY: '/sessions/today',
    STATS: '/sessions/stats'
  },
  DASHBOARD: {
    STATS: '/dashboard/stats',
    CHARTS: '/dashboard/charts'
  },
  REPORTS: {
    FINANCIAL: '/reports/financial',
    MONTHLY: '/reports/monthly'
  }
} as const;