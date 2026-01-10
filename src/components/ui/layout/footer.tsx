'use client';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <motion.footer 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="border-t border-slate-200 bg-white/80 backdrop-blur py-8 mt-20"
    >
      <div className="max-w-5xl mx-auto px-4 flex flex-col gap-2 text-xs text-slate-500 sm:flex-row sm:justify-between sm:items-center">
        <p>© 2026 Tara Prasad Sharma. Ph.D. Mathematics @ Texas A&M.</p>
        <div className="flex gap-4">
          <a href="mailto:star2025@tamu.edu" className="hover:text-blue-600 font-medium">Email</a>
          <a href="https://linkedin.com/in/taraps" className="hover:text-blue-600 font-medium">LinkedIn</a>
        </div>
      </div>
    </motion.footer>
  );
}
