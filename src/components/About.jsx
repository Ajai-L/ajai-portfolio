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
    <section id="about" className="section">
      <div className="container">
        {/* Section Heading */}
        <div className="section-header">
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="section-label"
          >
            01 / Background
          </motion.span>
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="section-title"
          >
            About Me
          </motion.h2>
          <div className="section-bar" />
        </div>

        <div className="about-grid">
          {/* Bio (Left Column) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="about-bio"
          >
            <motion.div variants={itemVariants} className="about-education">
              <div className="about-edu-icon">
                <GraduationCap size={24} />
              </div>
              <div>
                <h3 className="about-edu-title">Education</h3>
                <p className="about-edu-school">Sri Eshwar College of Engineering</p>
                <p className="about-edu-date">B.E. Computer Science and Engineering | 2024 - 2028</p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="about-text">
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

          {/* Achievements (Right Column) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="about-achievements"
          >
            <h3 className="about-achievements-header">
              <Award size={20} />
              Achievements
            </h3>

            {/* Achievement Card 1 */}
            <div className="achievement-card">
              <div className="achievement-card-inner">
                <div className="achievement-icon">
                  <Trophy size={20} />
                </div>
                <div>
                  <h4 className="achievement-title">Runner-Up — Adya Hackathon</h4>
                  <p className="achievement-desc">
                    Developed an AI-driven startup solution focused on business plan optimizations.
                  </p>
                </div>
              </div>
            </div>

            {/* Achievement Card 2 */}
            <div className="achievement-card">
              <div className="achievement-card-inner">
                <div className="achievement-icon variant-2">
                  <Star size={20} />
                </div>
                <div>
                  <h4 className="achievement-title">Finalist — Best Frontend Developer</h4>
                  <p className="achievement-desc">
                    Recognized at a 2025 hackathon for outstanding responsive designs and user experience architecture.
                  </p>
                </div>
              </div>
            </div>

            {/* Achievement Card 3 */}
            <div className="achievement-card">
              <div className="achievement-card-inner">
                <div className="achievement-icon variant-3">
                  <Code2 size={20} />
                </div>
                <div>
                  <h4 className="achievement-title">Leetcode Max Rating: 1369</h4>
                  <p className="achievement-desc">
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
