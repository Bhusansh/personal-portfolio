'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.4, ease: "easeOut" } 
  }
} as const;

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1
    }
  }
} as const;

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Animated Hero Header */}
      <motion.section 
        className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {/* Background Pattern - Blue theme like original */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(120,119,198,0.1),transparent),radial-gradient(circle_at_80%_20%,rgba(255,119,198,0.1),transparent)]" />
        
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div variants={itemVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="inline-block px-8 py-4 bg-white/80 backdrop-blur-sm rounded-3xl border border-slate-200 shadow-2xl mb-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 bg-clip-text text-transparent leading-tight">
              Tara Prasad Sharma
            </h1>
          </motion.div>
          
          <motion.p 
            variants={itemVariants}
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-slate-700 max-w-3xl mx-auto leading-relaxed mb-12 px-4"
          >
            Ph.D. student in Mathematics at <span className="font-black text-blue-600">Texas A&M University</span>. 
            Exploring mathematics as a path to understand the world, grounded in Dhamma practice and curiosity.
          </motion.p>
          
          <motion.div 
            variants={itemVariants}
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/writings" className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold rounded-3xl shadow-2xl hover:shadow-3xl hover:scale-[1.02] transition-all duration-300 whitespace-nowrap">
              My Writings →
            </Link>
            <a href="/CV_Advance-2.pdf" download className="px-8 py-4 border-2 border-slate-300 text-slate-900 font-bold rounded-3xl hover:bg-slate-50 hover:shadow-xl transition-all duration-300 whitespace-nowrap">
              Download CV
            </a>
          </motion.div>
        </div>
      </motion.section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* My Journey */}
        <motion.section variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-black text-slate-900 mb-12 bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-center">
            My Journey
          </motion.h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              "From serene hills of Sikkim, India where education and self-awareness walk hand in hand",
              "Long-time Vipassana practitioner and volunteer at meditation centers",
              "Ph.D. at Texas A&M — mathematics as a way of seeing the world clearly",
              "Love for writing about Math, Dhamma, and Nature"
            ].map((journey, index) => (
              <motion.div
                key={journey}
                variants={itemVariants}
                className="group p-8 rounded-3xl bg-white/70 backdrop-blur-sm border border-slate-200 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer"
              >
                <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-4 group-hover:scale-110 transition-transform" />
                <p className="text-xl font-semibold text-slate-800 leading-relaxed group-hover:text-blue-700 transition-colors">{journey}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Grounded in Dhamma */}
        <motion.section variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-black text-slate-900 mb-12 bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-center">
            Grounded in Dhamma
          </motion.h2>
          
          <div className="max-w-3xl mx-auto text-center">
            <motion.div variants={itemVariants} className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-4xl p-12 border border-blue-200 shadow-2xl">
              <div className="text-6xl mb-8">🌿</div>
              <p className="text-2xl font-semibold text-slate-800 mb-6 leading-relaxed max-w-2xl mx-auto">
                Long-time practitioner and volunteer of Vipassana meditation — a path of self-transformation through observation and equanimity.
              </p>
              <p className="text-xl text-slate-600 max-w-xl mx-auto">
                Dhamma cultivates clarity, discipline, and compassion that enrich research, teaching, and daily life.
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* Core Values - Like original style */}
        <motion.section variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-black text-slate-900 mb-12 bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-center">
            My Values
          </motion.h2>
          
          <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              { icon: "🔍", title: "Curiosity", desc: "I always ask why and how" },
              { icon: "✨", title: "Simplicity", desc: "Explaining complex ideas so anyone can understand" },
              { icon: "🙏", title: "Service", desc: "Positive impact through teaching, volunteering, research" },
              { icon: "🧘", title: "Mindfulness", desc: "Staying balanced and aware in all I do" }
            ].map((value, index) => (
              <motion.div 
                key={value.title}
                variants={itemVariants}
                className="text-center p-10 rounded-4xl border-4 border-white/50 shadow-2xl hover:shadow-3xl hover:-translate-y-4 transition-all duration-500 bg-white/70 backdrop-blur-sm group"
              >
                <div className="text-6xl mb-6 group-hover:scale-110 transition-transform">{value.icon}</div>
                <h3 className="text-3xl font-black text-slate-900 mb-4 group-hover:text-blue-700 transition-colors">{value.title}</h3>
                <p className="text-xl text-slate-600 font-semibold">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Beyond Academia */}
        <motion.section variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-black text-slate-900 mb-12 bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-center">
            Beyond Academia
          </motion.h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div variants={itemVariants} className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-4xl p-10 border border-blue-200 shadow-2xl hover:shadow-3xl hover:-translate-y-3 transition-all duration-500 text-center">
              <div className="text-5xl mb-6">🌳</div>
              <h3 className="text-3xl font-black text-slate-900 mb-4">Nature Walks</h3>
              <p className="text-xl text-slate-700 leading-relaxed">Quiet walks that keep me connected to the natural world and grounded in the present moment.</p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="bg-gradient-to-br from-indigo-50 to-slate-50 rounded-4xl p-10 border border-indigo-200 shadow-2xl hover:shadow-3xl hover:-translate-y-3 transition-all duration-500 text-center">
              <div className="text-5xl mb-6">📝</div>
              <h3 className="text-3xl font-black text-slate-900 mb-4">Writing</h3>
              <p className="text-xl text-slate-700 leading-relaxed">Exploring ideas at the intersection of mathematics, Dhamma practice, and observations from nature.</p>
            </motion.div>
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section 
          className="text-center py-24 bg-white/70 backdrop-blur-sm rounded-4xl border border-slate-200 shadow-2xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text">
            Connect with Purpose
          </motion.h2>
          <motion.p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Mathematics, Dhamma, nature, or shared curiosity — let's explore together.
          </motion.p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <Link href="/writings" className="px-10 py-5 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold text-lg rounded-3xl shadow-2xl hover:shadow-3xl hover:scale-[1.02] transition-all duration-300">
              Read My Writings
            </Link>
            <Link href="/contact" className="px-10 py-5 border-3 border-slate-300 text-slate-900 font-bold text-lg rounded-3xl hover:bg-slate-50 hover:shadow-xl transition-all duration-300">
              Get In Touch
            </Link>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
