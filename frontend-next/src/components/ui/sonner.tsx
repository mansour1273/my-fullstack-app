'use client';

import { useTheme } from 'next-themes';
import { Toaster as Sonner } from 'sonner';

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = 'light' } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps['theme']}
      className="toaster group"
      dir="rtl"
      toastOptions={{
        classNames: {
          toast:
            'group toast group-[.toaster]:bg-white group-[.toaster]:text-gray-900 group-[.toaster]:border-gray-200 group-[.toaster]:shadow-lg group-[.toaster]:rounded-xl group-[.toaster]:p-4 group-[.toaster]:font-sans',
          description: 'group-[.toast]:text-gray-600 group-[.toast]:text-sm group-[.toast]:mt-1',
          actionButton:
            'group-[.toast]:bg-blue-600 group-[.toast]:text-white group-[.toast]:font-medium group-[.toast]:rounded-lg group-[.toast]:text-sm',
          cancelButton:
            'group-[.toast]:bg-gray-100 group-[.toast]:text-gray-600 group-[.toast]:font-medium group-[.toast]:rounded-lg group-[.toast]:text-sm',
          success: 'group-[.toast]:border-green-200 group-[.toast]:bg-green-50',
          error: 'group-[.toast]:border-red-200 group-[.toast]:bg-red-50',
          warning: 'group-[.toast]:border-yellow-200 group-[.toast]:bg-yellow-50',
          info: 'group-[.toast]:border-blue-200 group-[.toast]:bg-blue-50',
        },
        style: {
          fontFamily: 'Vazirmatn, sans-serif',
          direction: 'rtl',
        },
      }}
      {...props}
    />
  );
};

export { Toaster };