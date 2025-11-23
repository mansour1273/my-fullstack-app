import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { statsAPI } from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    total_patients: 0,
    total_sessions: 0,
    active_patients: 0,
    completed_sessions_today: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const response = await statsAPI.getStats();
      setStats(response.data);
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'کل بیماران',
      value: stats.total_patients,
      color: 'blue',
      icon: '👥'
    },
    {
      title: 'کل جلسات',
      value: stats.total_sessions,
      color: 'green',
      icon: '📊'
    },
    {
      title: 'بیماران فعال',
      value: stats.active_patients,
      color: 'purple',
      icon: '✅'
    },
    {
      title: 'جلسات امروز',
      value: stats.completed_sessions_today,
      color: 'orange',
      icon: '📅'
    }
  ];

  const menuCards = [
    {
      title: 'ثبت بیمار جدید',
      description: 'افزودن بیمار جدید به سیستم',
      path: '/patient-form',
      icon: '👤',
      color: 'blue'
    },
    {
      title: 'لیست بیماران',
      description: 'مشاهده و مدیریت بیماران',
      path: '/patients-list',
      icon: '📋',
      color: 'green'
    },
    {
      title: 'ثبت جلسه',
      description: 'ثبت جلسه درمانی جدید',
      path: '/session-form',
      icon: '📅',
      color: 'purple'
    }
  ];

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto py-8 px-4">
        <div className="text-center">در حال بارگذاری...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-8 px-4">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-4">
          سیستم مدیریت کلینیک فیزیوتراپی
        </h1>
        <p className="text-gray-600 text-lg">مدیریت حرفه‌ای بیماران و جلسات درمانی</p>
      </header>

      {/* آمار سریع */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div className={`text-3xl font-bold text-${stat.color}-600 mb-2`}>
              {stat.value}
            </div>
            <div className="text-gray-600">{stat.title}</div>
          </div>
        ))}
      </div>

      {/* منوهای اصلی */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {menuCards.map((item, index) => (
          <Link
            key={index}
            to={item.path}
            className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition text-center block hover:transform hover:-translate-y-1"
          >
            <div className={`bg-${item.color}-100 text-${item.color}-600 p-4 rounded-xl inline-block mb-4 text-2xl`}>
              {item.icon}
            </div>
            <h3 className="text-2xl font-bold mb-3 text-gray-800">{item.title}</h3>
            <p className="text-gray-600 leading-relaxed">{item.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;