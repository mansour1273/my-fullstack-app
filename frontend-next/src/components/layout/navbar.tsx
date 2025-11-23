'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, 
  UserPlus, 
  Users, 
  FileText, 
  BarChart3,
  Activity
} from 'lucide-react';

// تابع ساده برای ادغام کلاس‌های Tailwind
function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

const navigation = [
  {
    name: 'داشبورد',
    href: '/dashboard',
    icon: Home,
  },
  {
    name: 'ثبت بیمار',
    href: '/patient-form',
    icon: UserPlus,
  },
  {
    name: 'لیست بیماران',
    href: '/patients-list',
    icon: Users,
  },
  {
    name: 'ثبت جلسه',
    href: '/session-form',
    icon: FileText,
  },
  {
    name: 'گزارشات',
    href: '/reports',
    icon: BarChart3,
  }
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* لوگو */}
          <div className="flex items-center">
            <Link href="/dashboard" className="flex items-center space-x-2 space-x-reverse">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Activity className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-xl text-gray-900">کلینیک فیزیوتراپی</span>
            </Link>
          </div>
          
          {/* منو */}
          <div className="flex items-center space-x-1 space-x-reverse">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                  )}
                >
                  <Icon size={18} className="ml-1" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}