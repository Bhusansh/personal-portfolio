'use client';

import { motion } from 'framer-motion';
import { CodeBracketIcon, AcademicCapIcon, BookOpenIcon } from '@heroicons/react/24/outline';

type Project = {
  title: string;
  period: string;
  role: string;
  stack: string[];
  summary: string;
  details: string;
};

const projects: Project[] = [
  {
    title: 'Modeling Population Dynamics in Infectious Diseases',
    period: '2024 – Ongoing',
    role: 'Lead researcher',
    stack: ['Mathematical biology', 'Differential equations', 'Python'],
    summary: 'Explores how small changes in parameters influence long-term behaviour of disease outbreaks.',
    details: 'Built compartmental models to study transmission under different intervention strategies. Calibrated parameters using synthetic data and compared stability properties of equilibria to understand how control policies affect persistence or extinction of the disease.',
  },
  {
    title: 'Topology and Stone–Čech Compactification',
    period: '2022 – 2023',
    role: 'M.Sc. thesis project',
    stack: ['Topology', 'Functional analysis', 'LaTeX'],
    summary: 'Investigated the universal property of βX and its role in analysis and algebraic topology.',
    details: 'Studied compactification of discrete spaces and analyzed how βX interacts with continuous maps. Wrote a formal thesis in LaTeX, focusing on clear exposition and carefully structured proofs aimed at advanced undergraduates.',
  },
  {
    title: 'Concept-Focused Mathematics Teaching Materials',
    period: '2017 – 2022',
    role: 'Designer & educator',
    stack: ['Teaching', 'Curriculum design', 'Assessment'],
    summary: 'Developed problem sets and lesson plans that connect rigorous proofs with intuitive pictures.',
    details: 'Designed worksheets, visual explanations, and graded exercises for algebra, calculus, and real analysis. The goal was to help students move from procedural exam preparation toward deeper structural understanding of mathematics.',
  },
];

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

export default function ProjectsPage() {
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
            Research & Projects
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-16 px-4"
          >
            Work at the intersection of mathematical theory, data-driven modeling, and teaching. 
            Each project balances rigorous reasoning with practical questions from real systems and classrooms.
          </motion.p>
        </div>
      </motion.section>

      {/* Projects Grid */}
      <motion.section 
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-24"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="grid gap-8 lg:gap-12">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              variants={itemVariants}
              className="group relative overflow-hidden rounded-4xl bg-white/80 backdrop-blur-sm border border-slate-200 p-10 lg:p-12 shadow-2xl hover:shadow-3xl hover:-translate-y-3 transition-all duration-700 hover:bg-white"
            >
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/3 via-transparent to-purple-500/3 opacity-0 group-hover:opacity-100 transition-all duration-700 -z-10" />
              
              <div className="relative">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-6 mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full group-hover:scale-125 transition-transform origin-left duration-300" />
                    <div>
                      <h3 className="text-3xl lg:text-4xl font-black text-slate-900 group-hover:text-blue-900 transition-colors line-clamp-2 leading-tight">
                        {project.title}
                      </h3>
                      <p className="text-xl font-semibold text-slate-700 mt-2">{project.role}</p>
                    </div>
                  </div>
                  
                  <div className="text-right whitespace-nowrap">
                    <span className="text-2xl font-black text-slate-500">{project.period}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-10">
                  <div>
                    <motion.p 
                      className="text-xl text-slate-700 leading-relaxed mb-6"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                    >
                      {project.summary}
                    </motion.p>
                    
                    <motion.p 
                      className="text-lg text-slate-600 leading-relaxed"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 }}
                    >
                      {project.details}
                    </motion.p>
                  </div>

                  {/* Tech Stack */}
                  <div className="space-y-3">
                    <h4 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <CodeBracketIcon className="w-6 h-6 text-blue-600" />
                      Tech Stack
                    </h4>
                    
                    <div className="flex flex-wrap gap-3">
                      {project.stack.map((tag, tagIndex) => (
                        <motion.span
                          key={tag}
                          className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 rounded-2xl font-semibold text-slate-800 text-sm shadow-lg hover:shadow-xl hover:scale-105 hover:-translate-y-1 group/tag transition-all duration-300 border border-slate-200"
                          initial={{ opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: tagIndex * 0.05 }}
                          whileHover={{ scale: 1.05 }}
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Project Type Icon */}
                <div className="flex items-center justify-between pt-8 border-t border-slate-200">
                  <div className="flex items-center gap-4">
                    {index === 0 && <AcademicCapIcon className="w-12 h-12 text-emerald-500 shadow-2xl" />}
                    {index === 1 && <BookOpenIcon className="w-12 h-12 text-purple-500 shadow-2xl" />}
                    {index === 2 && <AcademicCapIcon className="w-12 h-12 text-orange-500 shadow-2xl" />}
                  </div>
                  
                  <motion.div 
                    className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold rounded-3xl shadow-2xl hover:shadow-3xl hover:scale-[1.02] transition-all duration-300 cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    View Details →
                  </motion.div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          className="text-center py-20 mt-16 bg-gradient-to-r from-slate-900/10 via-blue-50/50 to-slate-900/10 rounded-4xl backdrop-blur-sm border border-slate-200 shadow-2xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h3 
            className="text-4xl md:text-5xl font-black text-slate-900 mb-6 bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text"
            animate={{ scale: [1, 1.01, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Ready to Collaborate?
          </motion.h3>
          <motion.p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Interested in research partnerships, consulting projects, or academic collaborations?
          </motion.p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center max-w-md mx-auto">
            <button className="px-10 py-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold text-xl rounded-3xl shadow-2xl hover:shadow-3xl hover:scale-[1.02] transition-all duration-300 whitespace-nowrap">
              Start Project
            </button>
            <button className="px-10 py-6 border-3 border-slate-300 text-slate-900 font-bold text-xl rounded-3xl hover:bg-slate-50 hover:shadow-2xl transition-all duration-300 whitespace-nowrap">
              Contact Me
            </button>
          </div>
        </motion.div>
      </motion.section>
    </div>
  );
}
