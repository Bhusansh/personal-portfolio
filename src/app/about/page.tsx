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
        {/* Background Pattern */}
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
            Ph.D. student in Mathematics at <span className="font-black text-blue-600">Texas A&M University</span> building mathematical and statistical models 
            that explain complex biological and real-world systems.
          </motion.p>
          
          <motion.div 
            variants={itemVariants}
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/projects" className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold rounded-3xl shadow-2xl hover:shadow-3xl hover:scale-[1.02] transition-all duration-300 whitespace-nowrap">
              View Projects →
            </Link>
            {/* ✅ CV DOWNLOAD FIXED */}
            <a href="/CV_Advance-2.pdf" download className="px-8 py-4 border-2 border-slate-300 text-slate-900 font-bold rounded-3xl hover:bg-slate-50 hover:shadow-xl transition-all duration-300 whitespace-nowrap">
              Download CV
            </a>
          </motion.div>
        </div>
      </motion.section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* Research Interests */}
        <motion.section variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-black text-slate-900 mb-12 bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-center">
            Research Interests
          </motion.h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              "Mathematical biology and biostatistics",
              "Data science and computational modeling", 
              "Functional analysis and algebraic topology",
              "Bridging rigorous proofs with numerical experimentation"
            ].map((interest, index) => (
              <motion.div
                key={interest}
                variants={itemVariants}
                className="group p-8 rounded-3xl bg-white/70 backdrop-blur-sm border border-slate-200 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer"
              >
                <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-4 group-hover:scale-110 transition-transform" />
                <p className="text-xl font-semibold text-slate-800 leading-relaxed group-hover:text-blue-700 transition-colors">{interest}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Education Timeline */}
        <motion.section variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-black text-slate-900 mb-12 bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-center">
            Education
          </motion.h2>
          
          <div className="relative max-w-3xl mx-auto">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 md:-translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-blue-500 to-purple-500" />
            
            <div className="space-y-8">
              {[
                { degree: "Ph.D. in Mathematics", institution: "Texas A&M University", detail: "Focus on data-driven modeling" },
                { degree: "M.Sc. in Mathematics", institution: "Sikkim University", detail: "Thesis on Stone–Čech compactification" },
                { degree: "B.Ed. in Mathematics", institution: "Sikkim University", detail: "" },
                { degree: "B.Sc. (Hons) in Mathematics", institution: "Sikkim University", detail: "" }
              ].map((edu, index) => (
                <motion.div
                  key={edu.degree}
                  variants={itemVariants}
                  className="flex items-start group"
                >
                  <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-all duration-300 z-10 relative">
                    <span className="text-2xl font-bold text-white">{4-index}</span>
                  </div>
                  <div className="ml-6 md:ml-8 bg-white/80 backdrop-blur-sm p-6 md:p-8 rounded-3xl border border-slate-200 shadow-xl flex-1 min-w-0">
                    <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-2">{edu.degree}</h3>
                    <p className="text-lg font-semibold text-slate-700 mb-1">{edu.institution}</p>
                    {edu.detail && (
                      <p className="text-slate-600">{edu.detail}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Teaching Experience */}
        <motion.section variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-black text-slate-900 mb-12 bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-center">
            Teaching & Mentoring
          </motion.h2>
          
          <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div variants={itemVariants} className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-4xl p-10 border border-emerald-200 shadow-2xl hover:shadow-3xl hover:-translate-y-3 transition-all duration-500">
              <div className="text-5xl mb-6">👨‍🏫</div>
              <h3 className="text-3xl font-black text-slate-900 mb-4">Classroom Teaching</h3>
              <p className="text-xl text-slate-700 leading-relaxed">
                Taught mathematics from secondary school to undergraduate level. Guided students 
                through algebra, analysis, calculus, and topology with intuitive explanations 
                and problem-solving strategies.
              </p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-4xl p-10 border border-purple-200 shadow-2xl hover:shadow-3xl hover:-translate-y-3 transition-all duration-500">
              <div className="text-5xl mb-6">🎯</div>
              <h3 className="text-3xl font-black text-slate-900 mb-4">Student Mentoring</h3>
              <p className="text-xl text-slate-700 leading-relaxed">
                Mentors students preparing for competitive exams and higher studies, helping 
                them connect abstract mathematical concepts with exam-oriented practice.
              </p>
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
            Let's Connect
          </motion.h2>
          <motion.p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Ready to discuss research collaboration, academic opportunities, or mathematics education?
          </motion.p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <Link href="/projects" className="px-10 py-5 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold text-lg rounded-3xl shadow-2xl hover:shadow-3xl hover:scale-[1.02] transition-all duration-300">
              Explore Projects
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
