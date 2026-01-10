import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'Tara Prasad Sharma | Portfolio',
  description: 'Ph.D. student in Mathematics at Texas A&M University – portfolio, research, and teaching.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-50 flex flex-col">
        <header className="border-b border-slate-200 bg-white/80 backdrop-blur sticky top-0 z-20">
  <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
    <a href="/" className="flex items-center gap-2">
      <span className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue-600 to-blue-400" />
      <span className="text-sm font-semibold tracking-tight text-slate-900">
        Tara Prasad Sharma
      </span>
    </a>
    <nav className="flex items-center gap-5 text-sm text-slate-600">
      <a href="/" className="hover:text-blue-600 font-semibold transition-colors">Home</a>
      <a href="/about" className="hover:text-blue-600 font-semibold transition-colors">About</a>
      <a href="/projects" className="hover:text-blue-600 font-semibold transition-colors">Projects</a>
      <a href="/blog" className="hover:text-blue-600 font-semibold transition-colors">Blog</a>
      <a href="/contact" className="hover:text-blue-600 font-semibold transition-colors">Contact</a>
      <a
        href="/CV_Advance-2.pdf"
        className="rounded-full border border-blue-600 px-3 py-1 text-xs font-medium text-blue-600 hover:bg-blue-50 transition-colors"
      >
        Download CV
      </a>
    </nav>
  </div>
</header>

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
