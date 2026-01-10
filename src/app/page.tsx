'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { 
  BookOpenIcon, 
  MicrophoneIcon, 
  AcademicCapIcon, 
  CodeBracketIcon 
} from '@heroicons/react/24/outline';

// FASTER variants - reduced delays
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

const heroTextVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
} as const;

export default function HomePage() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const stats = [
    { icon: BookOpenIcon, num: '5+', label: 'Peer-Reviewed Papers', gradient: 'from-blue-500/10 to-indigo-500/10', border: 'border-blue-100' },
    { icon: MicrophoneIcon, num: '15+', label: 'Conference Talks', gradient: 'from-emerald-500/10 to-teal-500/10', border: 'border-emerald-100' },
    { icon: AcademicCapIcon, num: '10+', label: 'Years Teaching', gradient: 'from-purple-500/10 to-pink-500/10', border: 'border-purple-100' },
    { icon: CodeBracketIcon, num: '50+', label: 'Projects Completed', gradient: 'from-orange-500/10 to-red-500/10', border: 'border-orange-100' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero - Instant */}
      <section className="relative h-[75vh] min-h-[600px] max-w-7xl mx-auto overflow-hidden">
        <Image src="/images/anton.jpg" alt="Ph.D. student portrait" fill className="object-cover object-left" priority />
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        />
        
        <motion.div 
          className="absolute inset-0 flex items-center justify-center lg:justify-start lg:pl-16 xl:pl-24"
          variants={heroTextVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="w-full max-w-4xl px-6 md:px-12 text-white">
            <motion.p variants={itemVariants} className="text-lg font-bold uppercase tracking-[0.3em] mb-6 text-blue-200">
              Mathematics · Data Science · Biology
            </motion.p>
            <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-[0.9] md:leading-[0.88] mb-8">
              <motion.span className="bg-gradient-to-r from-blue-300 via-white to-transparent bg-clip-text" whileHover={{ scale: 1.02 }}>
                Ph.D. Student
              </motion.span>
              <br />
              <span>in Mathematics</span>
            </motion.h1>
            <motion.p variants={itemVariants} className="text-xl md:text-2xl font-light leading-relaxed max-w-2xl mb-12">
              Exploring data-driven models of real-world systems through mathematical biology, biostatistics, and computational modeling.
            </motion.p>
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
              <motion.a href="/projects" className="px-8 py-4 bg-white text-slate-900 font-bold rounded-full shadow-2xl whitespace-nowrap" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                View Projects →
              </motion.a>
              <motion.a href="/about" className="px-8 py-4 border-2 border-white/50 text-white font-semibold rounded-full whitespace-nowrap" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                About & CV
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Description - Faster */}
        <motion.section className="text-center mb-24" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.4 }}>
          <motion.h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-8 bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text" whileInView={{ scale: [1, 1.01, 1] }} transition={{ duration: 0.4 }}>
            Research & Teaching Portfolio
          </motion.h2>
          <motion.p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed px-4" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.4 }}>
            Passionate about mathematical biology, biostatistics, and computational modeling. Sharing research publications, teaching experience, and projects built at the intersection of theory and real-world applications.
          </motion.p>
        </motion.section>

        {/* Snapshot - Faster stagger */}
        <motion.section className="grid grid-cols-1 lg:grid-cols-12 lg:gap-12 items-start mb-32" ref={ref} variants={containerVariants} initial="hidden" animate={isInView ? "visible" : "hidden"}>
          <motion.div className="lg:col-span-8 space-y-8" variants={itemVariants}>
            <motion.h2 className="text-5xl lg:text-6xl font-black text-slate-900 mb-8" variants={itemVariants}>Recent Highlights</motion.h2>
            
            <div className="space-y-6 text-lg md:text-xl text-slate-700 leading-relaxed max-w-2xl">
              {[
                { title: "SIAM Journal Publication", desc: "Data-driven models for biological pattern formation using reaction-diffusion systems." },
                { title: "Society for Mathematical Biology", desc: "Presented computational approaches to epidemiological modeling (200+ attendees)." },
                { title: "Graduate Seminar Series", desc: "Teaching advanced topics in functional analysis and applications." }
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  className="flex items-start gap-4 py-3"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <strong className="text-2xl text-slate-900 block font-black">{item.title}</strong>
                    <p className="text-slate-600">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <motion.div className="flex flex-wrap gap-4 pt-4" variants={itemVariants}>
              <motion.a href="/projects" className="rounded-full bg-blue-600 px-8 py-4 text-sm lg:text-base font-bold text-white shadow-lg whitespace-nowrap" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                Explore All Projects
              </motion.a>
              <motion.a href="/about" className="rounded-full border-2 border-slate-300 px-8 py-4 text-sm lg:text-base font-bold text-slate-900 whitespace-nowrap" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                Research Papers
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div className="lg:col-span-4 mt-12 lg:mt-0" variants={itemVariants}>
            <motion.div className="sticky top-24 rounded-3xl border border-slate-200 bg-white/95 backdrop-blur-sm p-8 shadow-2xl shadow-blue-900/10" whileHover={{ y: -4 }}>
              <h3 className="text-lg font-bold text-slate-900 uppercase tracking-wider mb-8 border-b border-slate-200 pb-6">Quick Snapshot</h3>
              <dl className="space-y-6">
                <div className="space-y-2">
                  <dt className="text-xs font-bold uppercase text-blue-600 tracking-wide">Current</dt>
                  <motion.dd className="font-bold text-2xl text-slate-900" whileHover={{ scale: 1.03 }}>Ph.D. Mathematics</motion.dd>
                  <dd className="text-blue-600 font-mono text-sm mt-1">Texas A&M University</dd>
                </div>
                <div className="space-y-2">
                  <dt className="text-xs font-bold uppercase text-blue-600 tracking-wide">Focus</dt>
                  <motion.dd className="font-semibold text-lg text-slate-900 leading-tight" whileHover={{ scale: 1.01 }}>
                    Mathematical biology<br/>Data science<br/>Functional analysis
                  </motion.dd>
                </div>
                <div className="space-y-2">
                  <dt className="text-xs font-bold uppercase text-blue-600 tracking-wide">Experience</dt>
                  <motion.dd className="font-bold text-2xl text-slate-900" whileHover={{ scale: 1.03 }}>10+ years</motion.dd>
                  <dd className="text-slate-600 text-sm mt-1">Teaching & Mentoring</dd>
                </div>
              </dl>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* Stats - FIXED with whileInView */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-32">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className={`group p-8 md:p-10 rounded-3xl border text-center cursor-pointer bg-gradient-to-br ${stat.gradient} ${stat.border}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -6, scale: 1.01 }}
            >
              <motion.div className="w-12 h-12 mx-auto mb-4">
                <stat.icon className="w-12 h-12 text-slate-500 group-hover:text-slate-700 transition-colors duration-200" />
              </motion.div>
              <motion.h3 className="text-3xl md:text-4xl font-black text-slate-900 mb-2" whileHover={{ scale: 1.05 }}>
                {stat.num}
              </motion.h3>
              <p className="text-slate-600 font-semibold text-sm md:text-base">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA - Instant */}
        <motion.section className="text-center py-24 px-8 bg-gradient-to-r from-slate-900/10 via-slate-50 to-slate-900/10 rounded-3xl backdrop-blur-sm border border-slate-200" initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5 }}>
          <motion.h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-6">Ready to collaborate?</motion.h2>
          <motion.p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Let's discuss research opportunities, consulting projects, or academic collaborations.
          </motion.p>
          <div className="flex flex-col lg:flex-row gap-6 justify-center items-center max-w-2xl mx-auto">
            <motion.a href="/contact" className="px-12 py-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold text-lg rounded-3xl shadow-2xl whitespace-nowrap flex-1 max-w-md" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              Get In Touch
            </motion.a>
            <motion.a href="/projects" className="px-12 py-6 border-3 border-slate-300 text-slate-900 font-bold text-lg rounded-3xl whitespace-nowrap flex-1 max-w-md" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              View Portfolio
            </motion.a>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
