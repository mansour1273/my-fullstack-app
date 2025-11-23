'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Dashboard() {
  const [stats, setStats] = useState({
    total_patients: 0,
    total_sessions: 0,
    active_patients: 0,
    completed_sessions_today: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStats({
        total_patients: 156,
        total_sessions: 423,
        active_patients: 28,
        completed_sessions_today: 12
      });
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const containerStyle = {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    fontFamily: 'Vazirmatn, Tahoma, sans-serif',
    direction: 'rtl' as const
  };

  const cardStyle = {
    background: 'rgba(255, 255, 255, 0.9)',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)'
  };

  if (loading) {
    return (
      <div style={containerStyle} className="flex items-center justify-center">
        <div style={cardStyle} className="text-center">
          <div style={{
            width: '40px',
            height: '40px',
            border: '3px solid #f3f3f3',
            borderTop: '3px solid #667eea',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 16px'
          }}></div>
          <p style={{ color: '#666' }}>در حال بارگذاری...</p>
        </div>
        <style jsx>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '32px 16px'
      }}>
        {/* هدر */}
        <header style={{
          textAlign: 'center',
          marginBottom: '48px',
          color: 'white'
        }}>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: 'bold',
            marginBottom: '16px',
            background: 'linear-gradient(135deg, #fff 0%, #e0e7ff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            کلینیک فیزیوتراپی
          </h1>
          <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>
            سیستم مدیریت یکپارچه درمانی
          </p>
        </header>

        {/* کارت‌های آمار */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '24px',
          marginBottom: '48px'
        }}>
          {/* کارت بیماران */}
          <div style={cardStyle}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '16px'
            }}>
              <div style={{
                background: '#dbeafe',
                padding: '12px',
                borderRadius: '12px',
                color: '#1d4ed8'
              }}>
                <span>👥</span>
              </div>
              <div style={{
                fontSize: '2rem',
                fontWeight: 'bold',
                color: '#1d4ed8'
              }}>
                {stats.total_patients}
              </div>
            </div>
            <h3 style={{
              fontWeight: 'bold',
              fontSize: '1.2rem',
              marginBottom: '8px',
              color: '#1f2937'
            }}>
              کل بیماران
            </h3>
            <p style={{ color: '#6b7280' }}>
              تعداد کل بیماران ثبت‌شده
            </p>
          </div>

          {/* کارت جلسات */}
          <div style={cardStyle}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '16px'
            }}>
              <div style={{
                background: '#dcfce7',
                padding: '12px',
                borderRadius: '12px',
                color: '#16a34a'
              }}>
                <span>📅</span>
              </div>
              <div style={{
                fontSize: '2rem',
                fontWeight: 'bold',
                color: '#16a34a'
              }}>
                {stats.total_sessions}
              </div>
            </div>
            <h3 style={{
              fontWeight: 'bold',
              fontSize: '1.2rem',
              marginBottom: '8px',
              color: '#1f2937'
            }}>
              جلسات کل
            </h3>
            <p style={{ color: '#6b7280' }}>
              تعداد کل جلسات درمانی
            </p>
          </div>

          {/* کارت بیماران فعال */}
          <div style={cardStyle}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '16px'
            }}>
              <div style={{
                background: '#f3e8ff',
                padding: '12px',
                borderRadius: '12px',
                color: '#9333ea'
              }}>
                <span>💪</span>
              </div>
              <div style={{
                fontSize: '2rem',
                fontWeight: 'bold',
                color: '#9333ea'
              }}>
                {stats.active_patients}
              </div>
            </div>
            <h3 style={{
              fontWeight: 'bold',
              fontSize: '1.2rem',
              marginBottom: '8px',
              color: '#1f2937'
            }}>
              بیماران فعال
            </h3>
            <p style={{ color: '#6b7280' }}>
              بیماران تحت درمان فعلی
            </p>
          </div>

          {/* کارت جلسات امروز */}
          <div style={cardStyle}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '16px'
            }}>
              <div style={{
                background: '#ffedd5',
                padding: '12px',
                borderRadius: '12px',
                color: '#ea580c'
              }}>
                <span>📈</span>
              </div>
              <div style={{
                fontSize: '2rem',
                fontWeight: 'bold',
                color: '#ea580c'
              }}>
                {stats.completed_sessions_today}
              </div>
            </div>
            <h3 style={{
              fontWeight: 'bold',
              fontSize: '1.2rem',
              marginBottom: '8px',
              color: '#1f2937'
            }}>
              جلسات امروز
            </h3>
            <p style={{ color: '#6b7280' }}>
              جلسات انجام‌شده امروز
            </p>
          </div>
        </div>

        {/* اقدامات سریع */}
        <div style={cardStyle}>
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            marginBottom: '24px',
            color: '#1f2937'
          }}>
            اقدامات سریع
          </h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '16px'
          }}>
            <Link href="/patient-form" style={{
              display: 'block',
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
              color: 'white',
              padding: '20px',
              borderRadius: '12px',
              textDecoration: 'none',
              transition: 'transform 0.2s'
            }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '8px' }}>
                ثبت بیمار جدید
              </h3>
              <p style={{ opacity: 0.9 }}>افزودن بیمار جدید به سیستم</p>
            </Link>

            <Link href="/patients-list" style={{
              display: 'block',
              background: 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
              color: 'white',
              padding: '20px',
              borderRadius: '12px',
              textDecoration: 'none',
              transition: 'transform 0.2s'
            }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '8px' }}>
                مدیریت بیماران
              </h3>
              <p style={{ opacity: 0.9 }}>مشاهده و ویرایش اطلاعات بیماران</p>
            </Link>

            <Link href="/session-form" style={{
              display: 'block',
              background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
              color: 'white',
              padding: '20px',
              borderRadius: '12px',
              textDecoration: 'none',
              transition: 'transform 0.2s'
            }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '8px' }}>
                ثبت جلسه جدید
              </h3>
              <p style={{ opacity: 0.9 }}>ثبت جلسه درمانی برای بیمار</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}