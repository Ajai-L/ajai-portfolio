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
    <section id="contact" className="py-24 border-t border-zinc-900 bg-zinc-950 relative">
      {/* Glow backgrounds */}
      <div className="absolute top-[80%] left-1/2 -translate-x-1/2 w-[35vw] h-[35vw] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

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
            04 / Collaboration
          </motion.span>
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
          >
            Get In Touch
          </motion.h2>
          <div className="w-12 h-1 bg-gradient-to-r from-sky-400 to-indigo-500 rounded mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Info Side (Left) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div className="space-y-6">
              <motion.h3 variants={itemVariants} className="text-2xl font-bold text-white tracking-tight">
                Let's construct something impactive together.
              </motion.h3>
              
              <motion.p variants={itemVariants} className="text-zinc-400 leading-relaxed text-base">
                Whether you're looking to hire a Software Engineering Intern, need a responsive full-stack developer, or just want to chat about API architectures, my inbox is always open.
              </motion.p>
            </div>

            {/* Direct Connect Elements */}
            <motion.div variants={itemVariants} className="space-y-4 pt-10 lg:pt-0">
              <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-4">Direct Channels</h4>
              
              {/* Email */}
              <a
                href="mailto:ajai.l2024cse@sece.ac.in"
                className="flex items-center gap-4 p-4 rounded-xl border border-zinc-900 hover:border-zinc-800 bg-zinc-900/10 hover:bg-zinc-900/40 text-zinc-300 hover:text-white transition-all group"
              >
                <div className="p-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sky-400 group-hover:scale-105 transition-transform">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-zinc-500 block">Email</span>
                  <span className="text-sm font-medium">ajai.l2024cse@sece.ac.in</span>
                </div>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/Ajai-L"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl border border-zinc-900 hover:border-zinc-800 bg-zinc-900/10 hover:bg-zinc-900/40 text-zinc-300 hover:text-white transition-all group"
              >
                <div className="p-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-400 group-hover:scale-105 transition-transform">
                  <Github className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-zinc-500 block">GitHub Profile</span>
                  <span className="text-sm font-medium">github.com/Ajai-L</span>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl border border-zinc-900 hover:border-zinc-800 bg-zinc-900/10 hover:bg-zinc-900/40 text-zinc-300 hover:text-white transition-all group"
              >
                <div className="p-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-indigo-400 group-hover:scale-105 transition-transform">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-zinc-500 block">LinkedIn Connection</span>
                  <span className="text-sm font-medium">Connect on LinkedIn</span>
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
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-2xl border border-zinc-800/80 bg-zinc-900/10 flex flex-col gap-5 relative overflow-hidden"
            >
              <div className="flex items-center gap-3 mb-2">
                <MessageSquareCode className="h-5 w-5 text-sky-400" />
                <span className="font-mono text-xs text-zinc-400">Secure Contact Portal</span>
              </div>

              {/* Name Input */}
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-xs font-mono text-zinc-400">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. John Doe"
                  className="px-4 py-3 bg-zinc-900/60 border border-zinc-800 focus:border-sky-500/50 rounded-xl focus:ring-1 focus:ring-sky-500/50 outline-none text-white text-sm transition-colors"
                />
              </div>

              {/* Email Input */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-xs font-mono text-zinc-400">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. name@domain.com"
                  className="px-4 py-3 bg-zinc-900/60 border border-zinc-800 focus:border-sky-500/50 rounded-xl focus:ring-1 focus:ring-sky-500/50 outline-none text-white text-sm transition-colors"
                />
              </div>

              {/* Message Input */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs font-mono text-zinc-400">
                  Message Body
                </label>
                <textarea
                  id="message"
                  rows="4"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Details of your request..."
                  className="px-4 py-3 bg-zinc-900/60 border border-zinc-800 focus:border-sky-500/50 rounded-xl focus:ring-1 focus:ring-sky-500/50 outline-none text-white text-sm transition-colors resize-none"
                />
              </div>

              {/* Form Submission Feedback */}
              {status === 'success' && (
                <p className="text-xs text-emerald-400 font-mono">
                  ✓ Message transmitted successfully. I'll get back to you soon!
                </p>
              )}
              {status === 'error' && (
                <p className="text-xs text-red-400 font-mono">
                  ✗ Error: Please fill in all fields.
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full mt-2 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white text-zinc-950 font-medium hover:bg-zinc-200 disabled:bg-zinc-700 transition-colors cursor-pointer group"
              >
                <span>{status === 'sending' ? 'Transmitting...' : 'Send Message'}</span>
                <Send className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
