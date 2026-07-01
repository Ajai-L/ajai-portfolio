import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, Code2, GraduationCap, Award } from 'lucide-react';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section id="about" className="py-24 border-t border-zinc-900 bg-zinc-950/40 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col mb-16 md:mb-20">
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-mono tracking-widest text-sky-400 uppercase mb-2"
          >
            01 / Background
          </motion.span>
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
          >
            About Me
          </motion.h2>
          <div className="w-12 h-1 bg-gradient-to-r from-sky-400 to-indigo-500 rounded mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Bio (Left Column) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="lg:col-span-7 space-y-6"
          >
            <motion.div variants={itemVariants} className="flex items-start gap-4">
              <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl text-sky-400 mt-1 shrink-0">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-zinc-100 mb-1">Education</h3>
                <p className="text-zinc-300 font-medium">Sri Eshwar College of Engineering</p>
                <p className="text-xs font-mono text-zinc-500">B.E. Computer Science and Engineering | 2024 - 2028</p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-4 pt-4 text-zinc-400 leading-relaxed text-base sm:text-lg">
              <p>
                I am a dedicated Computer Science student passionate about full-stack engineering, high-throughput systems, and semantic backend services. I specialize in backend architecture and responsive frontend engineering.
              </p>
              <p>
                Holding a strong foundation in Data Structures, Object-Oriented Programming (OOPs), and Database Management Systems, I design systems with reliability and performance in mind.
              </p>
              <p>
                My technical focus ranges from building secure REST APIs using Spring Boot and Node.js to creating rich, responsive user interfaces with React. I constantly strive to write clean, modular, and maintainable code.
              </p>
            </motion.div>
          </motion.div>

          {/* Achievements / Credentials (Right Column) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <h3 className="text-lg font-semibold text-zinc-200 font-mono tracking-tight flex items-center gap-2 mb-4">
              <Award className="h-5 w-5 text-sky-400" />
              Achievements
            </h3>

            {/* Achievement Card 1 */}
            <div className="p-5 rounded-2xl border border-zinc-800/80 bg-zinc-900/30 hover:bg-zinc-900/60 transition-all duration-300 group">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20 group-hover:scale-105 transition-transform">
                  <Trophy className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-white group-hover:text-sky-400 transition-colors">
                    Runner-Up — Adya Hackathon
                  </h4>
                  <p className="text-sm text-zinc-400 mt-1 leading-relaxed">
                    Developed an AI-driven startup solution focused on business plan optimizations.
                  </p>
                </div>
              </div>
            </div>

            {/* Achievement Card 2 */}
            <div className="p-5 rounded-2xl border border-zinc-800/80 bg-zinc-900/30 hover:bg-zinc-900/60 transition-all duration-300 group">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 group-hover:scale-105 transition-transform">
                  <Star className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-white group-hover:text-indigo-400 transition-colors">
                    Finalist — Best Frontend Developer
                  </h4>
                  <p className="text-sm text-zinc-400 mt-1 leading-relaxed">
                    Recognized at a 2025 hackathon for outstanding responsive designs and user experience architecture.
                  </p>
                </div>
              </div>
            </div>

            {/* Achievement Card 3 */}
            <div className="p-5 rounded-2xl border border-zinc-800/80 bg-zinc-900/30 hover:bg-zinc-900/60 transition-all duration-300 group">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 group-hover:scale-105 transition-transform">
                  <Code2 className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-white group-hover:text-emerald-400 transition-colors">
                    Leetcode Max Rating: 1369
                  </h4>
                  <p className="text-sm text-zinc-400 mt-1 leading-relaxed">
                    Consistently solving algorithmic problems to master complex data structures and backend logic.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
