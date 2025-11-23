// src/app/layout.tsx
import './globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
        {children}
      </body>
    </html>
  )
}