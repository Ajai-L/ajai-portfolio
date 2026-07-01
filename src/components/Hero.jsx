import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowUpRight } from 'lucide-react';
import { Github, Linkedin } from './Icons';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1], // Custom ease-out cubic
      },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Decorative Radial Grid / Glow backgrounds */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(56,189,248,0.08),rgba(255,255,255,0))]" />
      <div className="absolute top-[20%] left-[10%] w-[30vw] h-[30vw] rounded-full bg-sky-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[30vw] h-[30vw] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29370a_1px,transparent_1px),linear-gradient(to_bottom,#1f29370a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6 sm:space-y-8"
        >
          {/* Status Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center">
            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-zinc-900 border border-zinc-800 text-sky-400">
              <span className="h-2 w-2 rounded-full bg-sky-400 mr-2 animate-ping" />
              Available for Internships
            </span>
          </motion.div>

          {/* Name & Title */}
          <div className="space-y-4">
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white font-sans"
            >
              Hi, I'm{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-indigo-400 to-white">
                Ajai L
              </span>
            </motion.h1>
            
            <motion.h2
              variants={itemVariants}
              className="text-xl sm:text-3xl font-medium text-zinc-200 tracking-tight"
            >
              Software Engineering Intern & Full-Stack Developer
            </motion.h2>
          </div>

          {/* Sub-headline */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed"
          >
            Building scalable web applications, high-throughput systems, and semantic engines.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <a
              href="#projects"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white text-zinc-950 font-medium hover:bg-zinc-200 transition-colors shadow-lg shadow-white/5 group"
            >
              View My Projects
              <ArrowUpRight className="ml-2 h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            
            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-xl border border-zinc-800 bg-zinc-900/30 text-zinc-300 font-medium hover:text-white hover:bg-zinc-900/80 transition-colors backdrop-blur-sm"
            >
              Let's Connect
            </a>
          </motion.div>

          {/* Social Profiles & Contacts */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center gap-5 pt-8"
          >
            <a
              href="https://github.com/Ajai-L"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl border border-zinc-800/80 bg-zinc-900/20 text-zinc-400 hover:text-sky-400 hover:border-sky-500/30 transition-all duration-300 hover:shadow-[0_0_15px_rgba(56,189,248,0.1)]"
              title="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl border border-zinc-800/80 bg-zinc-900/20 text-zinc-400 hover:text-sky-400 hover:border-sky-500/30 transition-all duration-300 hover:shadow-[0_0_15px_rgba(56,189,248,0.1)]"
              title="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            
            <a
              href="mailto:ajai.l2024cse@sece.ac.in"
              className="p-3 rounded-xl border border-zinc-800/80 bg-zinc-900/20 text-zinc-400 hover:text-sky-400 hover:border-sky-500/30 transition-all duration-300 hover:shadow-[0_0_15px_rgba(56,189,248,0.1)]"
              title="Email Contact"
            >
              <Mail className="h-5 w-5" />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Bounce indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0], y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:block"
      >
        <a href="#about" className="flex flex-col items-center gap-1 text-zinc-500 hover:text-zinc-400">
          <span className="text-[10px] font-mono tracking-wider">SCROLL</span>
          <div className="w-1.5 h-6 rounded-full border border-zinc-700 flex justify-center p-0.5">
            <motion.div className="w-1 h-1.5 rounded-full bg-zinc-500" />
          </div>
        </a>
      </motion.div>
    </section>
  );
}
