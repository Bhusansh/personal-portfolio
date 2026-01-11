// src/app/layout.tsx (UPDATED)
import './globals.css';
import type { ReactNode } from 'react';
import Header from '@/components/layout/header'; // NEW IMPORT

export const metadata = {
  title: 'Tara Prasad Sharma | Portfolio',
  description: 'Ph.D. student in Mathematics at Texas A&M University – portfolio, research, and teaching.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-50 flex flex-col">
        <Header /> {/* HEADER NOW IMPORTED */}
        <main className="flex-1">{children}</main>
        <footer className="border-t border-slate-200 bg-slate-50">
          <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Tara Prasad Sharma. Ph.D. Mathematics @ Texas A&M.</p>
            <div className="flex gap-4">
              <a href="mailto:star2025@tamu.edu" className="hover:text-blue-600 font-medium transition-colors">Email</a>
              <a href="https://linkedin.com/in/taraps" className="hover:text-blue-600 font-medium transition-colors">LinkedIn</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
