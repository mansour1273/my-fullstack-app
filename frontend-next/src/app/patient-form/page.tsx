'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  User,
  Phone,
  IdCard,
  Stethoscope,
  Activity,
  CalendarCheck2,
  Hash,
  Save,
  ArrowLeft,
} from 'lucide-react';

interface Doctor {
  id: number;
  name: string;
}

export default function PatientFormPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [doctors, setDoctors] = useState<Doctor[]>([]);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    nationalId: '',
    doctor: '',
    affectedLimb: '',
    totalSessions: 10,
  });

  const handleChange = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  useEffect(() => {
    // گرفتن لیست دکترها از بک‌اند
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/doctors`)
      .then((res) => res.json())
      .then((data) => setDoctors(data))
      .catch((err) => console.error('Error fetching doctors:', err));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      toast.error('نام و تلفن الزامی است');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/patients`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          national_id: formData.nationalId.trim(),
          doctor: formData.doctor,
          affected_limb: formData.affectedLimb,
          total_sessions: formData.totalSessions,
        }),
      });

      if (!res.ok) {
        const text = await res.text();
        console.error('Server response:', text);
        throw new Error('خطا در ثبت بیمار');
      }

      toast.success('بیمار با موفقیت ثبت شد');
      router.push('/patients-list');
    } catch (err) {
      console.error(err);
      toast.error('خطا در ثبت بیمار');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <nav className="bg-white/80 backdrop-blur-lg shadow-xl border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <Link
            href="/dashboard"
            className="text-3xl font-bold text-indigo-700 flex items-center gap-3"
          >
            <Activity className="h-10 w-10 text-indigo-600" />
            کلینیک فیزیوتراپی آریا
          </Link>
          <div className="flex gap-10">
            <Link
              href="/dashboard"
              className="text-gray-700 hover:text-indigo-600 font-semibold text-lg transition"
            >
              داشبورد
            </Link>
            <Link
              href="/patients-list"
              className="text-gray-700 hover:text-indigo-600 font-semibold text-lg transition"
            >
              لیست بیماران
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
            ثبت بیمار جدید
          </h1>
          <p className="text-xl text-gray-600">
            لطفاً اطلاعات بیمار را با دقت وارد نمایید
          </p>
        </div>

        <Card className="shadow-2xl border-0 rounded-3xl overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-10">
            <CardTitle className="text-3xl font-bold text-center">
              فرم ثبت‌نام بیمار
            </CardTitle>
            <CardDescription className="text-indigo-100 text-lg text-center mt-3">
              تمام فیلدهای ستاره‌دار الزامی هستند
            </CardDescription>
          </CardHeader>

          <CardContent className="p-10 md:p-16">
            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* نام */}
                <div className="space-y-3">
                  <Label htmlFor="name" className="text-lg font-semibold flex items-center gap-2">
                    <User className="h-5 w-5 text-indigo-600" />
                    نام و نام خانوادگی <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className="h-14 text-lg rounded-xl border-2 focus:border-indigo-500"
                    placeholder="مثال: علیرضا محمدی"
                  />
                </div>

                {/* تلفن */}
                <div className="space-y-3">
                  <Label htmlFor="phone" className="text-lg font-semibold flex items-center gap-2">
                    <Phone className="h-5 w-5 text-indigo-600" />
                    شماره همراه <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="phone"
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    className="h-14 text-lg rounded-xl border-2 focus:border-indigo-500"
                    placeholder="09121234567"
                  />
                </div>

                {/* کد ملی */}
                <div className="space-y-3">
                  <Label htmlFor="nationalId" className="text-lg font-semibold flex items-center gap-2">
                    <IdCard className="h-5 w-5 text-indigo-600" />
                    کد ملی
                  </Label>
                  <Input
                    id="nationalId"
                    value={formData.nationalId}
                    onChange={(e) => handleChange('nationalId', e.target.value)}
                    maxLength={10}
                    className="h-14 text-lg rounded-xl border-2 focus:border-indigo-500"
                    placeholder="اختیاری - ۱۰ رقمی"
                  />
                </div>

                {/* تعداد جلسات */}
                <div className="space-y-3">
                  <Label htmlFor="sessions" className="text-lg font-semibold flex items-center gap-2">
                    <Hash className="h-5 w-5 text-indigo-600" />
                    تعداد جلسات
                  </Label>
                  <Input
                    id="sessions"
                    type="number"
                    value={formData.totalSessions}
                    onChange={(e) => handleChange('totalSessions', parseInt(e.target.value) || 10)}
                    min="1"
                    max="100"
                    className="h-14 text-lg rounded-xl border-2 focus:border-indigo-500"
                  />
                </div>

                {/* پزشک */}
                <div className="space-y-3">
                  <Label className="text-lg font-semibold flex items-center gap-2">
                    <Stethoscope className="h-5 w-5 text-indigo-600" />
                    پزشک معالج
                  </Label>
                  <Select
                    value={formData.doctor}
                    onValueChange={(v) => handleChange('doctor', v)}
                  >
                    <SelectTrigger className="h-14 text-lg rounded-xl border-2">
                      <SelectValue placeholder="انتخاب پزشک" />
                    </SelectTrigger>
                    <SelectContent>
                      {doctors.length > 0 ? (
                        doctors.map((doc) => (
                          <SelectItem key={doc.id} value={doc.name}>
                            {doc.name}
                          </SelectItem>
                        ))
                      ) : (
                        <SelectItem value="loading">در حال بارگذاری...</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>

                {/* عضو آسیب‌دیده */}
                <div className="space-y-3">
                  <Label className="text-lg font-semibold flex items-center gap-2">
                    <Activity className="h-5 w-5 text-indigo-600" />
                    عضو آسیب‌دیده
                  </Label>
                  <Select
                    value={formData.affectedLimb}
                    onValueChange={(v) => handleChange('affectedLimb', v)}
                  >
                    <SelectTrigger className="h-14 text-lg rounded-xl border-2">
                      <SelectValue placeholder="انتخاب عضو" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="شانه راست">شانه راست</SelectItem>
                      <SelectItem value="شانه چپ">شانه چپ</SelectItem>
                      <SelectItem value="زانوی راست">زانوی راست</SelectItem>
                      <SelectItem value="زانوی چپ">زانوی چپ</SelectItem>
                      <SelectItem value="کمر">کمر</SelectItem>
                      <SelectItem value="گردن">گردن</SelectItem>
                      <SelectItem value="مچ دست">مچ دست</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-6 pt-10">
                <Button
                  type="submit"
                  disabled={loading}
                  className="h-16 text-xl font-bold rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-xl transform hover:scale-105 transition-all duration-300 flex-1"
                >
                  {loading ? 'در حال ثبت...' : <><Save className="h-7 w-7 ml-3" /> ثبت بیمار</>}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.push('/patients-list')}
                  className="h-16 text-xl font-bold rounded-2xl border-2 border-gray-300 hover:bg-gray-100 flex-1"
                >
                  <ArrowLeft className="h-7 w-7 ml-3" />
                  بازگشت به لیست
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
