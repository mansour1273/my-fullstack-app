// src/app/session-form/page.tsx - نسخه با جستجوی واقعی
'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Navbar } from '@/components/layout/navbar';
import { SessionFormData, Patient, SessionType } from '@/types';
import { SESSION_TYPES } from '@/types/constants';
import { Calendar, User, FileText, ArrowLeft, Save, Activity, Search, X, Phone, IdCard } from 'lucide-react';

export default function SessionFormPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [patientsLoading, setPatientsLoading] = useState(true);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [completedSessions, setCompletedSessions] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  
  const searchInputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState<SessionFormData>({
    patientId: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    type: 'exercise',
    notes: ''
  });

  // لود بیماران
  useEffect(() => {
    const loadPatients = async () => {
      try {
        setPatientsLoading(true);
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/patients`);
        if (!response.ok) throw new Error('خطا در دریافت بیماران');
        const data = await response.json();
        const list = Array.isArray(data) ? data : data?.data || [];
        setPatients(list.filter((p: any) => p.id && p.name));
      } catch (error) {
        toast.error('خطا در بارگذاری بیماران');
        setPatients([]);
      } finally {
        setPatientsLoading(false);
      }
    };
    loadPatients();
  }, []);

  // فیلتر بیماران بر اساس جستجو
  const filteredPatients = patients.filter(patient =>
    patient.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.phone?.includes(searchQuery) ||
    patient.national_id?.includes(searchQuery)
  );

  // مدیریت کلیک خارج
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (resultsRef.current && !resultsRef.current.contains(event.target as Node) &&
          searchInputRef.current && !searchInputRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // وقتی بیمار انتخاب شد، تعداد جلسات انجام شده رو لود کن
  useEffect(() => {
    const loadCompletedSessions = async () => {
      if (!formData.patientId) {
        setSelectedPatient(null);
        setCompletedSessions(0);
        return;
      }

      const patient = patients.find(p => p.id === Number(formData.patientId));
      setSelectedPatient(patient || null);

      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/sessions?patient_id=${formData.patientId}`);
        if (res.ok) {
          const sessions = await res.json();
          setCompletedSessions(sessions.length);
        }
      } catch (err) {
        setCompletedSessions(0);
      }
    };

    loadCompletedSessions();
  }, [formData.patientId, patients]);

  const handlePatientSelect = (patient: Patient) => {
    setFormData(prev => ({ ...prev, patientId: String(patient.id) }));
    setSelectedPatient(patient);
    setSearchQuery(patient.name || '');
    setShowResults(false);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setIsSearching(true);
    
    if (value.trim().length > 0) {
      setShowResults(true);
    } else {
      setShowResults(false);
    }
    
    // اگر بیمار انتخاب شده بود و کاربر شروع به جستجو کرد، انتخاب رو پاک کن
    if (selectedPatient && value !== selectedPatient.name) {
      setFormData(prev => ({ ...prev, patientId: '' }));
      setSelectedPatient(null);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setShowResults(false);
    setFormData(prev => ({ ...prev, patientId: '' }));
    setSelectedPatient(null);
    searchInputRef.current?.focus();
  };

  const handleSearchFocus = () => {
    if (searchQuery.trim().length > 0 && filteredPatients.length > 0) {
      setShowResults(true);
    }
  };

  const handleChange = (field: keyof SessionFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.patientId) return toast.error('لطفاً یک بیمار انتخاب کنید');

    setLoading(true);
    try {
      const submitData = new FormData();
      submitData.append('patient_id', formData.patientId);
      submitData.append('description', formData.description.trim() || 'بدون شرح');
      if (formData.notes?.trim()) submitData.append('notes', formData.notes.trim());

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/sessions`, {
        method: 'POST',
        body: submitData,
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || 'خطا در ثبت جلسه');
      }

      toast.success('جلسه با موفقیت ثبت شد');
      setFormData({
        patientId: '',
        description: '',
        date: new Date().toISOString().split('T')[0],
        type: 'exercise',
        notes: ''
      });
      setSelectedPatient(null);
      setSearchQuery('');
    } catch (err: any) {
      toast.error(err.message || 'خطا در ثبت جلسه');
    } finally {
      setLoading(false);
    }
  };

  const remainingSessions = selectedPatient ? (selectedPatient.total_sessions || 0) - completedSessions : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Navbar />

      <div className="container max-w-4xl mx-auto p-6 py-12">
        {/* هدر لوکس */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4 flex items-center justify-center gap-4">
            <FileText className="h-14 w-14 text-indigo-600" />
            ثبت جلسه درمانی
          </h1>
          <p className="text-xl text-gray-600">با دقت و عشق، پیشرفت بیمار را ثبت کنید</p>
        </div>

        <form onSubmit={handleSubmit}>
          <Card className="shadow-2xl rounded-3xl overflow-hidden border-0">
            <CardHeader className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-12">
              <CardTitle className="text-3xl font-bold text-center">فرم ثبت جلسه</CardTitle>
              <p className="text-indigo-100 text-center mt-3 text-lg">کلینیک فیزیوتراپی امید</p>
            </CardHeader>

            <CardContent className="p-10 md:p-16 space-y-10">
              {/* انتخاب بیمار با جستجوی واقعی */}
              <div className="space-y-4">
                <Label className="text-xl font-bold flex items-center gap-3 text-indigo-700">
                  <User className="h-6 w-6" />
                  جستجو و انتخاب بیمار
                  <span className="text-red-500 text-xl">*</span>
                </Label>

                <div className="relative" ref={resultsRef}>
                  {/* فیلد جستجو */}
                  <div className="relative">
                    <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <Input
                      ref={searchInputRef}
                      type="text"
                      placeholder="نام، شماره تلفن یا کد ملی بیمار را وارد کنید..."
                      value={searchQuery}
                      onChange={(e) => handleSearchChange(e.target.value)}
                      onFocus={handleSearchFocus}
                      className="h-16 text-lg rounded-2xl border-2 pr-12 pl-12 border-indigo-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-300"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={clearSearch}
                        className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    )}
                  </div>

                  {/* نتایج جستجو */}
                  {showResults && (
                    <div className="absolute top-full left-0 right-0 bg-white border-2 border-indigo-200 rounded-2xl mt-2 max-h-96 overflow-y-auto shadow-2xl z-50">
                      {patientsLoading ? (
                        <div className="p-6 text-center text-gray-500">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto mb-2"></div>
                          در حال بارگذاری بیماران...
                        </div>
                      ) : filteredPatients.length === 0 ? (
                        <div className="p-6 text-center text-gray-500">
                          {searchQuery ? (
                            <div>
                              <User className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                              <p>بیماری با مشخصات "{searchQuery}" یافت نشد</p>
                              <p className="text-sm mt-1">مطمئن شوید نام، تلفن یا کد ملی را صحیح وارد کرده‌اید</p>
                            </div>
                          ) : (
                            <p>برای جستجو شروع به تایپ کنید</p>
                          )}
                        </div>
                      ) : (
                        <div className="py-2">
                          <div className="px-4 py-2 text-sm text-gray-500 border-b border-gray-100">
                            {filteredPatients.length} بیمار یافت شد
                          </div>
                          {filteredPatients.map(patient => (
                            <button
                              key={patient.id}
                              type="button"
                              onClick={() => handlePatientSelect(patient)}
                              className={`w-full p-4 text-right border-b border-gray-100 hover:bg-indigo-50 transition-all duration-200 ${
                                selectedPatient?.id === patient.id ? 'bg-indigo-100 border-indigo-200' : ''
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4 flex-1 min-w-0">
                                  <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                                    <span className="text-white font-bold text-lg">
                                      {patient.name?.charAt(0) || '?'}
                                    </span>
                                  </div>
                                  <div className="flex-1 min-w-0 text-right">
                                    <div className="font-bold text-lg text-gray-900 truncate">
                                      {patient.name}
                                    </div>
                                    <div className="text-sm text-gray-600 flex items-center justify-end gap-4 mt-1">
                                      {patient.phone && (
                                        <span className="flex items-center gap-1">
                                          <Phone className="h-3 w-3" />
                                          {patient.phone}
                                        </span>
                                      )}
                                      {patient.national_id && (
                                        <span className="flex items-center gap-1">
                                          <IdCard className="h-3 w-3" />
                                          {patient.national_id}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                </div>
                                {selectedPatient?.id === patient.id && (
                                  <Badge className="bg-green-500 hover:bg-green-600 flex-shrink-0 mr-2">
                                    انتخاب شده
                                  </Badge>
                                )}
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* راهنما */}
                {!selectedPatient && !searchQuery && (
                  <div className="text-center text-gray-500 text-sm bg-blue-50 p-3 rounded-lg border border-blue-200">
                    💡 برای انتخاب بیمار، نام، شماره تلفن یا کد ملی او را وارد کنید
                  </div>
                )}

                {/* کارت اطلاعات بیمار انتخاب شده */}
                {selectedPatient && (
                  <Card className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 p-6 animate-in fade-in duration-300">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                          {selectedPatient.name?.charAt(0) || '?'}
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-green-900">{selectedPatient.name}</h3>
                          <p className="text-gray-600 flex items-center gap-4 mt-1">
                            {selectedPatient.phone && (
                              <span className="flex items-center gap-1">
                                <Phone className="h-4 w-4" />
                                {selectedPatient.phone}
                              </span>
                            )}
                            {selectedPatient.national_id && (
                              <span className="flex items-center gap-1">
                                <IdCard className="h-4 w-4" />
                                کد ملی: {selectedPatient.national_id}
                              </span>
                            )}
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="flex items-center gap-4">
                          <Badge variant="secondary" className="text-lg px-4 py-2 bg-blue-100 text-blue-800">
                            انجام شده: {completedSessions}
                          </Badge>
                          <Badge 
                            variant="default" 
                            className={`text-lg px-4 py-2 ${
                              remainingSessions > 0 
                                ? 'bg-green-500 hover:bg-green-600' 
                                : 'bg-red-500 hover:bg-red-600'
                            }`}
                          >
                            باقی‌مانده: {remainingSessions}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-500 mt-2">
                          از مجموع {selectedPatient.total_sessions || 0} جلسه
                        </p>
                      </div>
                    </div>
                  </Card>
                )}
              </div>

              {/* بقیه فرم بدون تغییر */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label className="text-xl font-bold flex items-center gap-3 text-indigo-700">
                    <Calendar className="h-6 w-6" />
                    تاریخ جلسه
                  </Label>
                  <Input
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleChange('date', e.target.value)}
                    className="h-14 text-lg rounded-2xl border-2"
                  />
                </div>

                <div className="space-y-3">
                  <Label className="text-xl font-bold flex items-center gap-3 text-indigo-700">
                    <Activity className="h-6 w-6" />
                    نوع جلسه
                  </Label>
                  <Select value={formData.type} onValueChange={(v: SessionType) => handleChange('type', v)}>
                    <SelectTrigger className="h-14 text-lg rounded-2xl border-2">
                      <SelectValue placeholder="نوع جلسه را انتخاب کنید" />
                    </SelectTrigger>
                    <SelectContent>
                      {SESSION_TYPES.map(t => (
                        <SelectItem key={t.value} value={t.value} className="text-lg">
                          {t.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* بقیه کد بدون تغییر */}
              <div className="space-y-3">
                <Label className="text-xl font-bold flex items-center gap-3 text-indigo-700">
                  <FileText className="h-6 w-6" />
                  شرح جلسه (اختیاری)
                </Label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  placeholder="توضیحات درمان انجام شده، وضعیت بیمار، تمرینات تجویز شده و..."
                  rows={6}
                  className="text-lg rounded-2xl border-2 resize-none"
                />
              </div>

              <div className="space-y-3">
                <Label className="text-xl font-bold flex items-center gap-3 text-indigo-700">
                  <FileText className="h-6 w-6" />
                  یادداشت‌های اضافی (اختیاری)
                </Label>
                <Textarea
                  value={formData.notes}
                  onChange={(e) => handleChange('notes', e.target.value)}
                  placeholder="توصیه‌ها، داروها، برنامه خانگی، نکات مهم برای جلسه بعد..."
                  rows={4}
                  className="text-lg rounded-2xl border-2 resize-none"
                />
              </div>

              <div className="flex flex-col md:flex-row gap-6 pt-8">
                <Button
                  type="submit"
                  disabled={loading || !formData.patientId}
                  className="flex-1 h-16 text-xl font-bold rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-2xl transform hover:scale-105 transition-all duration-300"
                >
                  {loading ? (
                    <>
                      <div className="h-6 w-6 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                      در حال ثبت...
                    </>
                  ) : (
                    <>
                      <Save className="h-7 w-7 ml-3" />
                      ثبت جلسه
                    </>
                  )}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.push('/patients-list')}
                  className="flex-1 h-16 text-xl font-bold rounded-2xl border-2"
                >
                  <ArrowLeft className="h-7 w-7 ml-3" />
                  بازگشت
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      </div>
    </div>
  );
}