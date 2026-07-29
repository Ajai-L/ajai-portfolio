import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowUpRight } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import heroImg from '../assets/hero.png';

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
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section id="home" className="hero section">
      {/* Decorative background elements */}
      <div className="hero-bg-glow-1" />
      <div className="hero-bg-glow-2" />
      <div className="hero-grid-pattern" />

      <div className="container hero-content">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0' }}
        >
          {/* Status Badge */}
          <motion.div variants={itemVariants}>
            <span className="hero-status-badge">
              <span className="hero-status-dot" />
              Available for Internships
            </span>
          </motion.div>

          {/* Name & Title */}
          <motion.h1 variants={itemVariants} style={{ marginTop: '8px' }}>
            Hi, I'm{' '}
            <span className="hero-name-accent">Ajai L</span>
          </motion.h1>

          <motion.h2 variants={itemVariants} className="hero-subtitle">
            Software Engineering Intern & Full-Stack Developer
          </motion.h2>

          {/* Sub-headline */}
          <motion.p variants={itemVariants} className="hero-description">
            Building scalable web applications, high-throughput systems, and semantic engines.
          </motion.p>

          {/* Hero Image — LCP-optimized */}
          <motion.div variants={itemVariants} className="hero-image-wrapper">
            <img
              src={heroImg}
              alt="Ajai L — Full-Stack Developer"
              className="hero-image"
              width={320}
              height={320}
              loading="eager"
              fetchPriority="high"
            />
          </motion.div>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="hero-ctas">
            <a href="#projects" className="btn btn-primary">
              View My Projects
              <ArrowUpRight size={16} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Let's Connect
            </a>
          </motion.div>

          {/* Social Profiles */}
          <motion.div variants={itemVariants} className="hero-socials">
            <a
              href="https://github.com/Ajai-L"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-icon"
              title="GitHub"
            >
              <Github style={{ width: 20, height: 20 }} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-icon"
              title="LinkedIn"
            >
              <Linkedin style={{ width: 20, height: 20 }} />
            </a>
            <a
              href="mailto:ajai.l2024cse@sece.ac.in"
              className="hero-social-icon"
              title="Email Contact"
            >
              <Mail size={20} />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator — desktop only */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0], y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
        className="hero-scroll-indicator"
      >
        <a href="#about" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', color: 'inherit', textDecoration: 'none' }}>
          <span className="hero-scroll-label">SCROLL</span>
          <div className="hero-scroll-track">
            <motion.div className="hero-scroll-thumb" />
          </div>
        </a>
      </motion.div>
    </section>
  );
}
