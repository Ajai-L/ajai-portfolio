import React from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, ArrowUpRight, Server, Globe, Database, Shield } from 'lucide-react';
import { Github } from './Icons';

const featuredProject = {
  title: 'Online Food Ordering System',
  role: 'Full-Stack Intern',
  tech: ['Java Spring Boot', 'React', 'PostgreSQL', 'JWT Authentication'],
  description:
    'Developed a robust backend architecture for an online food ordering platform, featuring secure user sessions via JSON Web Tokens and robust relational data management using PostgreSQL. Designed RESTful API endpoints for menu management, cart operations, and order processing with role-based access control.',
  github: 'https://github.com/Ajai-L',
};

const otherProjects = [
  {
    title: 'CareerLens',
    role: 'Creator',
    tech: ['Python (Flask)', 'MongoDB', 'Scikit-learn', 'spaCy'],
    description:
      'A high-throughput resume-to-job semantic alignment engine built on asynchronous NLP extraction. Leverages in-memory skill taxonomies and transformer-based embeddings for real-time gap analysis between unstructured resumes and job specifications.',
    github: 'https://github.com/Ajai-L',
  },
  {
    title: 'TrackIt',
    role: 'Creator',
    tech: ['ReactJS', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    description:
      'Centralized academic productivity platform featuring a dynamic assignment tracking system, comprehensive note management, and personalized dashboard. Implemented secure JWT-based authentication.',
    github: 'https://github.com/Ajai-L',
  },
  {
    title: 'OpenSelf',
    role: 'Creator',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'PostgreSQL'],
    description:
      'A peer-to-peer educational resource sharing platform managing users, books, and exchange requests through authenticated REST APIs and a structured relational database.',
    github: 'https://github.com/Ajai-L',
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
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section id="projects" className="section">
      {/* Decorative background glows */}
      <div className="projects-bg-glow-1" />
      <div className="projects-bg-glow-2" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        {/* Section Heading */}
        <div className="section-header">
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="section-label"
          >
            03 / Showcase
          </motion.span>
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="section-title"
          >
            Featured Projects
          </motion.h2>
          <div className="section-bar" />
        </div>

        {/* ── Featured Project (Full Width Hero Card) ── */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -4 }}
          className="project-featured"
        >
          <div className="project-featured-layout">
            {/* Left: Info */}
            <div>
              <span className="project-featured-ribbon">
                <Shield size={12} />
                Internship Project
              </span>
              <h3 className="project-featured-title">{featuredProject.title}</h3>
              <p className="project-featured-desc">{featuredProject.description}</p>
              <div className="project-featured-actions">
                <a href={featuredProject.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  View Source
                  <ArrowUpRight size={16} />
                </a>
                <a href={featuredProject.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  <Github style={{ width: 18, height: 18 }} />
                  GitHub
                </a>
              </div>
            </div>

            {/* Right: Architecture Flow */}
            <div className="project-arch-flow">
              <span className="project-arch-title">Architecture Flow</span>

              <div className="arch-flow-row">
                <div className="arch-node">
                  <Globe size={16} />
                  React Frontend
                </div>
                <span className="arch-arrow">→</span>
                <div className="arch-node">
                  <Server size={16} />
                  Spring Boot API
                </div>
              </div>
              <div className="arch-flow-row">
                <div className="arch-node">
                  <Server size={16} />
                  Spring Boot API
                </div>
                <span className="arch-arrow">→</span>
                <div className="arch-node">
                  <Database size={16} />
                  PostgreSQL
                </div>
              </div>
              <div className="arch-flow-row">
                <div className="arch-node">
                  <Shield size={16} />
                  JWT Auth Layer
                </div>
                <span className="arch-arrow">↔</span>
                <div className="arch-node">
                  <Server size={16} />
                  REST Endpoints
                </div>
              </div>

              <div className="project-featured-tech">
                {featuredProject.tech.map((t) => (
                  <span key={t} className="badge">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Other Projects Grid ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="projects-grid"
        >
          {otherProjects.map((project) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className="project-card"
            >
              <div>
                <div className="project-card-header">
                  <div className="project-card-icon">
                    <FolderGit2 size={24} />
                  </div>
                  <div className="project-card-meta">
                    <span className="project-role-badge">{project.role}</span>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-github-link"
                      title="View Source on GitHub"
                    >
                      <Github style={{ width: 16, height: 16 }} />
                    </a>
                  </div>
                </div>

                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-desc">{project.description}</p>
              </div>

              <div className="project-card-tech">
                {project.tech.map((t) => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
