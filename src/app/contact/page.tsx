'use client';

import { motion } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { EnvelopeIcon, IdentificationIcon, ChatBubbleLeftIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import emailjs from '@emailjs/browser';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1
    }
  }
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.4, ease: "easeOut" } 
  }
} as const;

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  // ✅ FIXED: Initialize EmailJS only on client-side
  useEffect(() => {
    if (typeof window !== 'undefined') {
      emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '');
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formRef.current) return;

    setStatus('sending');
    setErrorMsg('');

    try {
      const result = await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || '',
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || '',
        formRef.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || ''
      );

      if (result.status === 200) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus('idle'), 3000);
      } else {
        throw new Error('Invalid response status');
      }
    } catch (error: any) {
      console.error('EmailJS Error:', error);
      setStatus('error');
      setErrorMsg(error.text || 'Failed to send message. Please try email directly.');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Hero Header */}
      <motion.section 
        className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(59,130,246,0.08),transparent),radial-gradient(circle_at_80%_20%,rgba(120,119,198,0.08),transparent)]" />
        
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl lg:text-7xl font-black bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 bg-clip-text text-transparent leading-tight mb-6"
          >
            Get In Touch
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-16 px-4"
          >
            Questions about research collaboration, teaching opportunities, or mathematics? 
            Short, focused messages work best.
          </motion.p>
        </div>
      </motion.section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 space-y-20">
        {/* Contact Methods */}
        <motion.section 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
        >
          {/* Email */}
          <motion.div variants={itemVariants} className="group relative overflow-hidden rounded-4xl bg-white/80 backdrop-blur-sm border border-slate-200 p-10 shadow-2xl hover:shadow-3xl hover:-translate-y-3 transition-all duration-500 hover:bg-white">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-all duration-500" />
            <div className="relative flex items-start gap-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-all duration-300 flex-shrink-0">
                <EnvelopeIcon className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1 min-w-0 pt-2">
                <h3 className="text-2xl font-black text-slate-900 mb-3 group-hover:text-blue-900 transition-colors">Email</h3>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">Best for detailed research discussions and supervision inquiries.</p>
                <Link
                  href="mailto:star2025@tamu.edu"
                  className="inline-flex items-center gap-2 font-bold text-xl text-slate-900 hover:text-blue-600 group/link transition-all duration-300"
                >
                  star2025@tamu.edu
                  <svg className="w-5 h-5 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </Link>
              </div>
            </div>
          </motion.div>

          {/* LinkedIn */}
          <motion.div variants={itemVariants} className="group relative overflow-hidden rounded-4xl bg-white/80 backdrop-blur-sm border border-slate-200 p-10 shadow-2xl hover:shadow-3xl hover:-translate-y-3 transition-all duration-500 hover:bg-white">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-all duration-500" />
            <div className="relative flex items-start gap-6">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-all duration-300 flex-shrink-0">
                <IdentificationIcon className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1 min-w-0 pt-2">
                <h3 className="text-2xl font-black text-slate-900 mb-3 group-hover:text-emerald-900 transition-colors">LinkedIn</h3>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">Professional networking, conferences, and mentoring questions.</p>
                <Link
                  href="https://linkedin.com/in/taraps"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-bold text-xl text-slate-900 hover:text-emerald-600 group/link transition-all duration-300"
                >
                  linkedin.com/in/taraps
                  <svg className="w-5 h-5 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* Contact Form */}
        <motion.section 
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <motion.div 
            className="relative rounded-4xl bg-white/90 backdrop-blur-sm border border-slate-200 p-12 shadow-2xl hover:shadow-3xl hover:-translate-y-2 transition-all duration-500"
            whileHover={{ scale: 1.01 }}
          >
            <div className="absolute -top-12 left-1/2 -translate-x-1/2">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-blue-600 rounded-3xl flex items-center justify-center shadow-2xl">
                <ChatBubbleLeftIcon className="w-12 h-12 text-white" />
              </div>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-2 text-center">Send Message</h2>
            <p className="text-lg text-slate-600 mb-12 text-center leading-relaxed max-w-md mx-auto">
              Quick form for research collaborations and academic inquiries
            </p>

            {status === 'success' && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-8 p-6 bg-emerald-100 border border-emerald-300 rounded-3xl text-center text-emerald-800 font-semibold"
              >
                🎉 Message sent successfully! Thank you.
              </motion.div>
            )}

            {status === 'error' && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-8 p-6 bg-red-100 border border-red-300 rounded-3xl text-center text-red-800 font-semibold"
              >
                {errorMsg}
              </motion.div>
            )}

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="user_name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-4 rounded-2xl border border-slate-200 bg-white/50 backdrop-blur-sm text-lg placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="Your name"
                    required
                    disabled={status === 'sending'}
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="user_email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-4 rounded-2xl border border-slate-200 bg-white/50 backdrop-blur-sm text-lg placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="you@example.com"
                    required
                    disabled={status === 'sending'}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-slate-700 mb-2">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-4 rounded-2xl border border-slate-200 bg-white/50 backdrop-blur-sm text-lg placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Research collaboration, supervision, question..."
                  required
                  disabled={status === 'sending'}
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-4 rounded-2xl border border-slate-200 bg-white/50 backdrop-blur-sm text-lg placeholder-slate-400 resize-vertical focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Tell me about your project or question..."
                  required
                  disabled={status === 'sending'}
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === 'sending'}
                className={`w-full font-bold py-6 px-8 rounded-3xl text-xl shadow-2xl transition-all duration-300 flex items-center justify-center gap-3 ${
                  status === 'sending'
                    ? 'bg-slate-400 cursor-not-allowed text-slate-500 shadow-none'
                    : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white hover:shadow-3xl hover:scale-[1.02]'
                }`}
                whileHover={status === 'sending' ? {} : { scale: 1.02 }}
                whileTap={status === 'sending' ? {} : { scale: 0.98 }}
              >
                {status === 'sending' ? (
                  <>
                    Sending...
                    <svg className="w-6 h-6 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                  </>
                ) : (
                  <>
                    Send Message
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </motion.section>
      </div>
    </div>
  );
}
