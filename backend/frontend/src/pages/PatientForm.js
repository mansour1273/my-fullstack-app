import React, { useState } from 'react';
import { patientAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';

const PatientForm = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    national_id: '',
    doctor: '',
    affected_limb: '',
    insurance_basic: '',
    insurance_complementary: '',
    total_sessions: 10
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      // ایجاد FormData
      const submitData = new FormData();
      Object.keys(formData).forEach(key => {
        if (formData[key] !== '') {
          submitData.append(key, formData[key]);
        }
      });

      const response = await patientAPI.create(submitData);
      
      setMessage({
        type: 'success',
        text: `بیمار "${response.data.name}" با موفقیت ثبت شد. کد بیمار: ${response.data.id}`
      });

      // ریست فرم
      setFormData({
        name: '',
        phone: '',
        national_id: '',
        doctor: '',
        affected_limb: '',
        insurance_basic: '',
        insurance_complementary: '',
        total_sessions: 10
      });

    } catch (error) {
      console.error('Error creating patient:', error);
      setMessage({
        type: 'error',
        text: error.response?.data?.detail || 'خطا در ثبت بیمار'
      });
    } finally {
      setLoading(false);
    }
  };

  const insuranceBasicOptions = [
    { value: '', label: 'انتخاب کنید' },
    { value: 'social_security', label: 'تأمین اجتماعی' },
    { value: 'health', label: 'سلامت' },
    { value: 'armed_forces', label: 'نیروهای مسلح' },
    { value: 'none', label: 'ندارد' }
  ];

  const insuranceComplementaryOptions = [
    { value: '', label: 'انتخاب کنید' },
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
    { value: 'dana', label: 'دانا' }
  ];

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold text-center mb-8">ثبت بیمار جدید</h1>
      
      <div className="bg-white p-6 rounded-2xl shadow-lg">
        {message.text && (
          <div className={`mb-6 p-4 rounded-xl ${
            message.type === 'success' 
              ? 'bg-green-100 text-green-700 border border-green-200' 
              : 'bg-red-100 text-red-700 border border-red-200'
          }`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* اطلاعات شخصی */}
          <div className="bg-gray-50 p-6 rounded-xl border">
            <h2 className="text-xl font-bold mb-4 text-gray-800">اطلاعات شخصی بیمار</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">نام بیمار *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">تلفن</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">کد ملی</label>
                <input
                  type="text"
                  name="national_id"
                  value={formData.national_id}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">پزشک معالج</label>
                <input
                  type="text"
                  name="doctor"
                  value={formData.doctor}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-gray-700 mb-2">عضو آسیب دیده</label>
                <input
                  type="text"
                  name="affected_limb"
                  value={formData.affected_limb}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* اطلاعات بیمه */}
          <div className="bg-gray-50 p-6 rounded-xl border">
            <h2 className="text-xl font-bold mb-4 text-gray-800">اطلاعات بیمه</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">بیمه پایه</label>
                <select
                  name="insurance_basic"
                  value={formData.insurance_basic}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
                >
                  {insuranceBasicOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">بیمه تکمیلی</label>
                <select
                  name="insurance_complementary"
                  value={formData.insurance_complementary}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
                >
                  {insuranceComplementaryOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">تعداد جلسات</label>
                <input
                  type="number"
                  name="total_sessions"
                  value={formData.total_sessions}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
                  min="1"
                  max="100"
                />
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? 'در حال ثبت...' : 'ثبت بیمار جدید'}
            </button>
            
            <button
              type="button"
              onClick={() => navigate('/patients-list')}
              className="flex-1 bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition"
            >
              مشاهده لیست بیماران
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PatientForm;