'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { Search, UserPlus, Edit, Trash2, Phone, Stethoscope, Activity, AlertCircle } from 'lucide-react';

interface Patient {
  id: number;
  name: string;
  phone: string;
  doctor?: string;
  affected_limb?: string;
  total_sessions: number;
}

interface SessionCount {
  patient_id: number;
  completed_count: number;
}

export default function PatientsListPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [sessionCounts, setSessionCounts] = useState<Record<number, number>>({}); // patient_id → تعداد جلسات برگزار شده
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDoctor, setFilterDoctor] = useState('');
  const [filterLimb, setFilterLimb] = useState('');
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  // بارگذاری بیماران
  const loadPatients = async () => {
    try {
      const res = await fetch(`${API_URL}/patients`);
      if (!res.ok) throw new Error('خطا در دریافت بیماران');
      const data = await res.json();
      setPatients(Array.isArray(data) ? data : []);
    } catch (err) {
      setMessage({ type: 'error', text: 'خطا در دریافت بیماران' });
    }
  };

  // بارگذاری تعداد جلسات برگزار شده (این مهمه!)
  const loadSessionCounts = async () => {
    try {
      const res = await fetch(`${API_URL}/sessions/count-by-patient`);
      if (!res.ok) throw new Error('خطا در دریافت جلسات');
      const data: SessionCount[] = await res.json();
      const counts: Record<number, number> = {};
      data.forEach(item => {
        counts[item.patient_id] = item.completed_count;
      });
      setSessionCounts(counts);
    } catch (err) {
      console.warn('اندپوینت sessions/count-by-patient موجود نیست — جلسات باقیمانده بر اساس کل جلسات محاسبه میشه');
      setSessionCounts({});
    }
  };

  const deletePatient = async (id: number) => {
    if (!confirm('آیا مطمئن هستید که می‌خواهید این بیمار را حذف کنید؟')) return;

    setDeletingId(id);
    try {
      const res = await fetch(`${API_URL}/patients/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('خطا در حذف');

      setPatients(prev => prev.filter(p => p.id !== id));
      setMessage({ type: 'success', text: 'بیمار با موفقیت حذف شد' });
      setTimeout(() => setMessage(null), 4000);
    } catch (err) {
      setMessage({ type: 'error', text: 'خطا در حذف بیمار' });
      setTimeout(() => setMessage(null), 5000);
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      await Promise.all([loadPatients(), loadSessionCounts()]);
      setLoading(false);
    };
    fetchAll();
  }, []);

  // محاسبه جلسات باقیمانده
  const getRemainingSessions = (patient: Patient): number => {
    const completed = sessionCounts[patient.id] || 0;
    return Math.max(0, patient.total_sessions - completed);
  };

  // فیلتر و جستجو
  const filteredPatients = useMemo(() => {
    return patients.filter(patient => {
      const search = searchTerm.toLowerCase();
      const matchesSearch = !searchTerm ||
        patient.name.toLowerCase().includes(search) ||
        patient.phone.includes(searchTerm) ||
        patient.id.toString().includes(searchTerm);

      const matchesDoctor = !filterDoctor || patient.doctor === filterDoctor;
      const matchesLimb = !filterLimb || patient.affected_limb === filterLimb;

      return matchesSearch && matchesDoctor && matchesLimb;
    });
  }, [patients, sessionCounts, searchTerm, filterDoctor, filterLimb]);

  const uniqueDoctors = Array.from(new Set(patients.map(p => p.doctor).filter(Boolean)));
  const uniqueLimbs = Array.from(new Set(patients.map(p => p.affected_limb).filter(Boolean)));

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-2xl font-bold text-blue-700 flex items-center gap-4">
          <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-600 border-t-transparent"></div>
          در حال بارگذاری...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {message && (
          <div className={`mb-6 p-5 rounded-2xl text-center font-bold text-lg shadow-lg flex items-center justify-center gap-3 ${
            message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            <AlertCircle className="w-6 h-6" />
            {message.text}
          </div>
        )}

        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">لیست بیماران</h1>
        </div>

        {/* جستجو و فیلتر */}
        <div className="bg-white rounded-3xl shadow-2xl p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="relative">
              <Search className="absolute right-4 top-4 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="جستجو نام، تلفن یا کد..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pr-12 pl-4 py-4 rounded-2xl border-2 border-gray-200 focus:border-blue-500 outline-none transition-all text-lg"
              />
            </div>
            <select value={filterDoctor} onChange={(e) => setFilterDoctor(e.target.value)} className="px-4 py-4 rounded-2xl border-2 border-gray-200 focus:border-blue-500 outline-none text-lg">
              <option value="">همه پزشکان</option>
              {uniqueDoctors.map(doc => <option key={doc} value={doc}>{doc}</option>)}
            </select>
            <select value={filterLimb} onChange={(e) => setFilterLimb(e.target.value)} className="px-4 py-4 rounded-2xl border-2 border-gray-200 focus:border-blue-500 outline-none text-lg">
              <option value="">همه اعضا</option>
              {uniqueLimbs.map(limb => <option key={limb} value={limb}>{limb}</option>)}
            </select>
          </div>

          <div className="flex justify-between items-center">
            <div className="text-lg font-bold text-gray-700">
              تعداد بیماران: <span className="text-3xl text-blue-600">{filteredPatients.length}</span>
            </div>
            <Link href="/patient-form" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-4 px-8 rounded-2xl shadow-xl flex items-center gap-3 transform hover:scale-105 transition-all">
              <UserPlus className="w-6 h-6" /> ثبت بیمار جدید
            </Link>
          </div>
        </div>

        {/* جدول */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {filteredPatients.length === 0 ? (
            <div className="text-center py-20 text-gray-500 text-2xl">هیچ بیماری یافت نشد</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                  <tr>
                    <th className="px-6 py-5 text-right">#</th>
                    <th className="px-6 py-5 text-right">نام بیمار</th>
                    <th className="px-6 py-5 text-right"><Phone className="inline w-5 h-5 ml-2" />تلفن</th>
                    <th className="px-6 py-5 text-right">پزشک</th>
                    <th className="px-6 py-5 text-right">عضو</th>
                    <th className="px-6 py-5 text-center">جلسات باقیمانده</th>
                    <th className="px-6 py-5 text-center">عملیات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredPatients.map((patient) => {
                    const remaining = getRemainingSessions(patient);
                    return (
                      <tr key={patient.id} className="hover:bg-blue-50 transition-colors">
                        <td className="px-6 py-5 text-center font-bold text-blue-600">#{patient.id}</td>
                        <td className="px-6 py-5 font-bold text-lg">{patient.name}</td>
                        <td className="px-6 py-5 font-mono dir-ltr text-left">{patient.phone}</td>
                        <td className="px-6 py-5">{patient.doctor || '-'}</td>
                        <td className="px-6 py-5 text-amber-700 font-medium">{patient.affected_limb || '-'}</td>
                        <td className="px-6 py-5 text-center">
                          <div className={`text-3xl font-bold ${remaining === 0 ? 'text-red-600' : remaining <= 3 ? 'text-amber-600' : 'text-emerald-600'}`}>
                            {remaining}
                          </div>
                          <div className="text-sm text-gray-500">از {patient.total_sessions} جلسه</div>
                          {remaining === 0 && <div className="text-red-600 text-xs mt-1 font-bold">تمام شده</div>}
                          {remaining <= 3 && remaining > 0 && <div className="text-amber-600 text-xs mt-1 font-bold">در حال اتمام</div>}
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex justify-center gap-3">
                            <Link href={`/patient-form/${patient.id}`} className="bg-emerald-500 hover:bg-emerald-600 text-white p-3 rounded-xl shadow-lg transform hover:scale-110 transition-all">
                              <Edit className="w-5 h-5" />
                            </Link>
                            <button
                              onClick={() => deletePatient(patient.id)}
                              disabled={deletingId === patient.id}
                              className="bg-red-500 hover:bg-red-600 disabled:opacity-50 text-white p-3 rounded-xl shadow-lg transform hover:scale-110 transition-all"
                            >
                              {deletingId === patient.id ? 
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : 
                                <Trash2 className="w-5 h-5" />
                              }
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}