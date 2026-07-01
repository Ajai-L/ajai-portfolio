import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Cpu, Database, CheckCircle2 } from 'lucide-react';

const skillCategories = [
  {
    title: 'Languages',
    icon: Terminal,
    description: 'Core programming languages for algorithms & interfaces.',
    skills: ['Java', 'C++', 'C', 'JavaScript', 'HTML', 'CSS'],
    colorClass: 'from-sky-500/10 to-sky-400/5 text-sky-400 border-sky-500/20',
  },
  {
    title: 'Frameworks & Tech',
    icon: Cpu,
    description: 'Frameworks used to construct secure, scalable codebases.',
    skills: ['ReactJS', 'Spring-Boot', 'NodeJS', 'Express.js'],
    colorClass: 'from-indigo-500/10 to-indigo-400/5 text-indigo-400 border-indigo-500/20',
  },
  {
    title: 'Databases & Tools',
    icon: Database,
    description: 'Relational & non-relational storage, CI/CD, and workflows.',
    skills: ['SQL', 'MongoDB', 'PostgreSQL', 'Git / GitHub', 'Postman', 'GitHub Actions (CI/CD)'],
    colorClass: 'from-emerald-500/10 to-emerald-400/5 text-emerald-400 border-emerald-500/20',
  },
];

export default function Skills() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  const badgeVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.3 },
    },
  };

  return (
    <section id="skills" className="py-24 border-t border-zinc-900 bg-zinc-950 relative">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] rounded-full bg-indigo-500/5 blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col mb-16 md:mb-20">
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-mono tracking-widest text-indigo-400 uppercase mb-2"
          >
            02 / Expertise
          </motion.span>
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
          >
            Skills & Tech Stack
          </motion.h2>
          <div className="w-12 h-1 bg-gradient-to-r from-sky-400 to-indigo-500 rounded mt-4" />
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {skillCategories.map((category) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={category.title}
                variants={cardVariants}
                className="relative flex flex-col p-6 sm:p-8 rounded-2xl border border-zinc-800 bg-zinc-900/25 hover:border-zinc-700/80 transition-all duration-300 hover:shadow-xl hover:shadow-black/40 group overflow-hidden"
              >
                {/* Accent glow on top-right */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-white/5 to-transparent blur-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 rounded-xl border bg-gradient-to-br ${category.colorClass}`}>
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      {category.title}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-zinc-400 mb-8 leading-relaxed">
                  {category.description}
                </p>

                {/* Badge Grid */}
                <div className="flex flex-wrap gap-2.5 mt-auto">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill}
                      variants={badgeVariants}
                      whileHover={{ y: -2, scale: 1.03 }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium border border-zinc-800/80 bg-zinc-900/60 hover:bg-zinc-800/60 text-zinc-300 hover:text-white transition-all cursor-default"
                    >
                      <CheckCircle2 className="h-3 w-3 text-sky-400/85" />
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
