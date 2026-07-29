import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, MessageSquareCode } from 'lucide-react';
import { Github, Linkedin } from './Icons';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }

    // Simulate API request
    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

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
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="contact" className="section">
      {/* Background glow */}
      <div className="contact-bg-glow" />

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
            04 / Collaboration
          </motion.span>
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="section-title"
          >
            Get In Touch
          </motion.h2>
          <div className="section-bar" />
        </div>

        <div className="contact-grid">
          {/* Info Side (Left) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="contact-info"
          >
            <div className="contact-info-top">
              <motion.h3 variants={itemVariants} className="contact-info-heading">
                Let's construct something impactive together.
              </motion.h3>
              <motion.p variants={itemVariants} className="contact-info-text">
                Whether you're looking to hire a Software Engineering Intern, need a responsive full-stack developer, or just want to chat about API architectures, my inbox is always open.
              </motion.p>
            </div>

            {/* Direct Connect Elements */}
            <motion.div variants={itemVariants} className="contact-channels">
              <h4 className="contact-channels-label">Direct Channels</h4>

              {/* Email */}
              <a href="mailto:ajai.l2024cse@sece.ac.in" className="contact-channel-link">
                <div className="contact-channel-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="contact-channel-label">Email</span>
                  <span className="contact-channel-value">ajai.l2024cse@sece.ac.in</span>
                </div>
              </a>

              {/* GitHub */}
              <a href="https://github.com/Ajai-L" target="_blank" rel="noopener noreferrer" className="contact-channel-link">
                <div className="contact-channel-icon">
                  <Github style={{ width: 20, height: 20 }} />
                </div>
                <div>
                  <span className="contact-channel-label">GitHub Profile</span>
                  <span className="contact-channel-value">github.com/Ajai-L</span>
                </div>
              </a>

              {/* LinkedIn */}
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="contact-channel-link">
                <div className="contact-channel-icon">
                  <Linkedin style={{ width: 20, height: 20 }} />
                </div>
                <div>
                  <span className="contact-channel-label">LinkedIn Connection</span>
                  <span className="contact-channel-value">Connect on LinkedIn</span>
                </div>
              </a>
            </motion.div>
          </motion.div>

          {/* Form Side (Right) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="contact-form-header">
                <MessageSquareCode size={20} />
                <span>Secure Contact Portal</span>
              </div>

              {/* Name Input */}
              <div className="form-group">
                <label htmlFor="contact-name" className="form-label">Full Name</label>
                <input
                  type="text"
                  id="contact-name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. John Doe"
                  className="form-input"
                />
              </div>

              {/* Email Input */}
              <div className="form-group">
                <label htmlFor="contact-email" className="form-label">Email Address</label>
                <input
                  type="email"
                  id="contact-email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. name@domain.com"
                  className="form-input"
                />
              </div>

              {/* Message Input */}
              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">Message Body</label>
                <textarea
                  id="contact-message"
                  rows="4"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Details of your request..."
                  className="form-input"
                />
              </div>

              {/* Form Status Feedback */}
              {status === 'success' && (
                <p className="form-status success">
                  ✓ Message transmitted successfully. I'll get back to you soon!
                </p>
              )}
              {status === 'error' && (
                <p className="form-status error">
                  ✗ Error: Please fill in all fields.
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="form-submit-btn"
              >
                <span>{status === 'sending' ? 'Transmitting...' : 'Send Message'}</span>
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
