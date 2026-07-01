import React from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, ArrowUpRight } from 'lucide-react';
import { Github } from './Icons';

const projects = [
  {
    title: 'Online Food Ordering System',
    role: 'Full-Stack Intern',
    tech: ['Java Spring Boot', 'React', 'PostgreSQL', 'JWT Authentication'],
    description:
      'Developed a robust backend architecture for an online food ordering platform, featuring secure user sessions via JSON Web Tokens and robust relational data management using PostgreSQL.',
    github: 'https://github.com/Ajai-L',
    isInternship: true,
  },
  {
    title: 'CareerLens',
    role: 'Creator',
    tech: ['Python (Flask)', 'MongoDB', 'Scikit-learn', 'spaCy'],
    description:
      'A high-throughput resume-to-job semantic alignment engine built on asynchronous NLP extraction. Leverages in-memory skill taxonomies and transformer-based embeddings for real-time gap analysis between unstructured resumes and job specifications.',
    github: 'https://github.com/Ajai-L',
    isInternship: false,
  },
  {
    title: 'TrackIt',
    role: 'Creator',
    tech: ['ReactJS', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    description:
      'Centralized academic productivity platform featuring a dynamic assignment tracking system, comprehensive note management, and personalized dashboard. Implemented secure JWT-based authentication.',
    github: 'https://github.com/Ajai-L',
    isInternship: false,
  },
  {
    title: 'OpenSelf',
    role: 'Creator',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'PostgreSQL'],
    description:
      'A peer-to-peer educational resource sharing platform managing users, books, and exchange requests through authenticated REST APIs and a structured relational database.',
    github: 'https://github.com/Ajai-L',
    isInternship: false,
  },
];

export default function Projects() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1], // Custom smooth ease-out
      },
    },
  };

  return (
    <section id="projects" className="py-24 border-t border-zinc-900 bg-zinc-950/40 relative">
      {/* Decorative side lights */}
      <div className="absolute top-[30%] right-[-10vw] w-[30vw] h-[30vw] rounded-full bg-sky-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[30%] left-[-10vw] w-[30vw] h-[30vw] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col mb-16 md:mb-20">
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-mono tracking-widest text-sky-400 uppercase mb-2"
          >
            03 / Showcase
          </motion.span>
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
          >
            Featured Projects
          </motion.h2>
          <div className="w-12 h-1 bg-gradient-to-r from-sky-400 to-indigo-500 rounded mt-4" />
        </div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col justify-between p-6 sm:p-8 rounded-2xl border border-zinc-800 bg-zinc-900/20 hover:border-zinc-700/70 hover:bg-zinc-900/40 transition-all duration-300 shadow-lg shadow-black/10 overflow-hidden"
            >
              {/* Top Row: Icon and Actions */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 bg-zinc-900/60 border border-zinc-800 rounded-xl text-sky-400">
                    <FolderGit2 className="h-6 w-6" />
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-medium border ${
                      project.isInternship 
                        ? 'bg-sky-500/10 text-sky-400 border-sky-500/20' 
                        : 'bg-zinc-900 text-zinc-400 border-zinc-800'
                    }`}>
                      {project.role}
                    </span>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-zinc-900/45 border border-zinc-800 rounded-xl text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors"
                      title="View Source on GitHub"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                {/* Info */}
                <h3 className="text-xl font-bold text-white mb-3 tracking-tight group-hover:text-sky-400 transition-colors flex items-center gap-2">
                  {project.title}
                </h3>
                
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              {/* Bottom Row: Tech Tags */}
              <div className="mt-auto">
                <div className="flex flex-wrap gap-2 pt-4 border-t border-zinc-800/40">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-zinc-900 text-zinc-400 border border-zinc-800/60"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Subtle hover gradient border overlay */}
              <div className="absolute inset-0 border border-transparent rounded-2xl group-hover:border-sky-500/15 pointer-events-none transition-colors duration-300" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
