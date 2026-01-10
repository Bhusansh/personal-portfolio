'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRightIcon, ClockIcon } from '@heroicons/react/24/outline';

type BlogPost = {
  title: string;
  date: string;
  tag: string;
  summary: string;
  readingTime: string;
};

const posts: BlogPost[] = [
  {
    title: 'Why mathematical models matter in real-world decisions',
    date: 'January 2025',
    tag: 'Mathematical modeling',
    summary:
      'A short reflection on how carefully designed models help us reason about uncertainty, test scenarios, and communicate trade-offs to non-experts.',
    readingTime: '6 min read',
  },
  {
    title: 'Teaching analysis to build intuition, not fear',
    date: 'December 2024',
    tag: 'Teaching & pedagogy',
    summary:
      'Thoughts on guiding students from epsilon-delta definitions to a more intuitive feeling for limits, continuity, and convergence.',
    readingTime: '5 min read',
  },
  {
    title: 'Connecting topology with data science',
    date: 'October 2024',
    tag: 'Topology & data',
    summary:
      'An informal note on how ideas from topology and compactness shape the way we think about function spaces, optimization, and learning algorithms.',
    readingTime: '7 min read',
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

export default function BlogPage() {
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
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(59,130,246,0.08),transparent),radial-gradient(circle_at_80%_20%,rgba(120,119,198,0.08),transparent)] pointer-events-none" />
        
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl lg:text-7xl font-black bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 bg-clip-text text-transparent leading-tight mb-6"
          >
            Notes & Reflections
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-16 px-4"
          >
            Occasional writing on research, teaching, and how abstract mathematics connects back to real problems. 
            Readable for motivated students and colleagues from nearby fields.
          </motion.p>
        </div>
      </motion.section>

      {/* Blog Posts Grid */}
      <motion.section 
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-24"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="grid gap-6 lg:gap-8">
          {posts.map((post, index) => (
            <motion.article
              key={post.title}
              variants={itemVariants}
              className="group relative overflow-hidden rounded-3xl bg-white/80 backdrop-blur-sm border border-slate-200 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 hover:bg-white"
            >
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative p-8 lg:p-10">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full group-hover:scale-125 transition-transform origin-left" />
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 group-hover:text-blue-600 transition-colors">
                      {post.tag}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <ClockIcon className="w-4 h-4" />
                    <span>{post.date} • {post.readingTime}</span>
                  </div>
                </div>

                {/* Title */}
                <motion.h2 
                  className="text-2xl lg:text-3xl font-black text-slate-900 leading-tight mb-4 group-hover:text-blue-900 transition-colors line-clamp-2"
                  whileHover={{ scale: 1.02 }}
                >
                  {post.title}
                </motion.h2>

                {/* Summary */}
                <motion.p 
                  className="text-lg text-slate-600 leading-relaxed mb-8 line-clamp-3"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                >
                  {post.summary}
                </motion.p>

                {/* Read More Button */}
                <motion.div 
                  className="flex items-center gap-2 group-hover:gap-3 transition-all duration-300"
                  whileHover={{ x: 8 }}
                >
                  <Link
                    href={`/blog/${post.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                    className="group/read inline-flex items-center font-bold text-lg text-slate-900 hover:text-blue-600 transition-colors duration-300"
                  >
                    Read full post
                  </Link>
                  <ArrowRightIcon className="w-5 h-5 text-slate-400 group-hover/read:text-blue-600 transition-colors" />
                </motion.div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          className="text-center py-20 mt-16 bg-gradient-to-r from-slate-900/5 via-blue-50/50 to-slate-900/5 rounded-4xl backdrop-blur-sm border border-slate-200"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h3 
            className="text-3xl md:text-4xl font-black text-slate-900 mb-6 bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text"
            animate={{ scale: [1, 1.01, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            More insights coming soon
          </motion.h3>
          <motion.p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Subscribe to stay updated on new posts about mathematical modeling, teaching strategies, and research reflections.
          </motion.p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
            <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold rounded-3xl shadow-2xl hover:shadow-3xl hover:scale-[1.02] transition-all duration-300 whitespace-nowrap flex items-center gap-2">
              Subscribe Now
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            <Link href="/about" className="px-8 py-4 border-2 border-slate-300 text-slate-900 font-bold rounded-3xl hover:bg-slate-50 hover:shadow-xl transition-all duration-300 whitespace-nowrap">
              About Tara
            </Link>
          </div>
        </motion.div>
      </motion.section>
    </div>
  );
}
