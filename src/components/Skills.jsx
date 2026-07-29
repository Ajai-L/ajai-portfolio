import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Cpu, Database, CheckCircle2 } from 'lucide-react';

const skillCategories = [
  {
    title: 'Languages',
    icon: Terminal,
    description: 'Core programming languages for algorithms & interfaces.',
    skills: ['Java', 'C++', 'C', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Frameworks & Tech',
    icon: Cpu,
    description: 'Frameworks used to construct secure, scalable codebases.',
    skills: ['ReactJS', 'Spring-Boot', 'NodeJS', 'Express.js'],
  },
  {
    title: 'Databases & Tools',
    icon: Database,
    description: 'Relational & non-relational storage, CI/CD, and workflows.',
    skills: ['SQL', 'MongoDB', 'PostgreSQL', 'Git / GitHub', 'Postman', 'GitHub Actions (CI/CD)'],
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
    <section id="skills" className="section">
      {/* Background glow */}
      <div className="skills-bg-glow" />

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
            02 / Expertise
          </motion.span>
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="section-title"
          >
            Skills & Tech Stack
          </motion.h2>
          <div className="section-bar" />
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="skills-grid"
        >
          {skillCategories.map((category) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={category.title}
                variants={cardVariants}
                className="skill-card"
              >
                {/* Category Header */}
                <div className="skill-card-header">
                  <div className="skill-card-icon">
                    <IconComponent size={24} />
                  </div>
                  <h3 className="skill-card-title">{category.title}</h3>
                </div>

                <p className="skill-card-desc">{category.description}</p>

                {/* Badge Grid */}
                <div className="skill-badges">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill}
                      variants={badgeVariants}
                      whileHover={{ y: -2, scale: 1.03 }}
                      className="skill-badge"
                    >
                      <CheckCircle2 size={12} />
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
