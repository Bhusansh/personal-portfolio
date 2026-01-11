// src/components/Header.tsx (TYPE FIXED)
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';           // ✅ ONLY usePathname here
import { useState, useEffect } from 'react';             // ✅ useState + useEffect here

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState<boolean>(false);   // ✅ Now works perfectly

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur sticky top-0 z-20">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <span className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue-600 to-blue-400" />
          <span className="text-sm font-semibold tracking-tight text-slate-900">
            Tara Prasad Sharma
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-5 text-sm text-slate-600">
          <a href="/" className={`hover:text-blue-600 font-semibold transition-colors ${pathname === '/' ? 'text-blue-600' : ''}`}>Home</a>
          <a href="/about" className={`hover:text-blue-600 font-semibold transition-colors ${pathname === '/about' ? 'text-blue-600' : ''}`}>About</a>
          <a href="/projects" className={`hover:text-blue-600 font-semibold transition-colors ${pathname === '/projects' ? 'text-blue-600' : ''}`}>Projects</a>
          <a href="/blog" className={`hover:text-blue-600 font-semibold transition-colors ${pathname === '/blog' ? 'text-blue-600' : ''}`}>Blog</a>
          <a href="/contact" className={`hover:text-blue-600 font-semibold transition-colors ${pathname === '/contact' ? 'text-blue-600' : ''}`}>Contact</a>
          <a href="/CV_Advance-2.pdf" className="rounded-full border border-blue-600 px-3 py-1 text-xs font-medium text-blue-600 hover:bg-blue-50 transition-colors">
            Download CV
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-1"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} 
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur border-t border-slate-200">
          <nav className="flex flex-col gap-2 px-4 py-4 text-sm text-slate-600">
            <a href="/" className={`py-2 hover:text-blue-600 font-semibold transition-colors ${pathname === '/' ? 'text-blue-600' : ''}`}>Home</a>
            <a href="/about" className={`py-2 hover:text-blue-600 font-semibold transition-colors ${pathname === '/about' ? 'text-blue-600' : ''}`}>About</a>
            <a href="/projects" className={`py-2 hover:text-blue-600 font-semibold transition-colors ${pathname === '/projects' ? 'text-blue-600' : ''}`}>Projects</a>
            <a href="/blog" className={`py-2 hover:text-blue-600 font-semibold transition-colors ${pathname === '/blog' ? 'text-blue-600' : ''}`}>Blog</a>
            <a href="/contact" className={`py-2 hover:text-blue-600 font-semibold transition-colors ${pathname === '/contact' ? 'text-blue-600' : ''}`}>Contact</a>
            <a 
              href="/CV_Advance-2.pdf" 
              className="mt-2 rounded-full border border-blue-600 px-4 py-2 text-xs font-medium text-blue-600 hover:bg-blue-50 transition-colors w-fit"
            >
              Download CV
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
