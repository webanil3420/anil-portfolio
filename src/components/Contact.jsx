import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { FaWhatsapp, FaPhoneAlt, FaEnvelope, FaPaperPlane, FaGithub, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  const { personal } = portfolioData;
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate submission
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10"></div>

      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-10 md:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold font-orbitron text-center mb-4"
          >
            Get In <span className="text-gradient">Touch</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "100px" }}
            viewport={{ once: true }}
            className="h-1 bg-primary rounded-full"
          ></motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl font-bold mb-6 font-orbitron">Let's discuss your project</h3>
            <p className="text-text-60 mb-12 text-lg">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>

            <div className="space-y-6">
              <a href={personal.social.whatsapp} className="flex items-center gap-6 group">
                <div className="w-16 h-16 glass-card rounded-2xl flex items-center justify-center text-green-500 group-hover:bg-green-500 group-hover:text-white transition-all duration-300 neon-glow">
                  <FaWhatsapp size={28} />
                </div>
                <div>
                  <p className="text-text-40 text-sm uppercase tracking-widest font-bold">WhatsApp</p>
                  <p className="text-xl font-bold group-hover:text-primary transition-colors">+91 7489893420</p>
                </div>
              </a>

              <a href={personal.social.email} className="flex items-center gap-6 group">
                <div className="w-16 h-16 glass-card rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-dark transition-all duration-300 neon-glow">
                  <FaEnvelope size={28} />
                </div>
                <div>
                  <p className="text-text-40 text-sm uppercase tracking-widest font-bold">Email</p>
                  <p className="text-xl font-bold group-hover:text-primary transition-colors">anilpatidar3420@gmail.com</p>
                </div>
              </a>

              <a href={personal.social.phone} className="flex items-center gap-6 group">
                <div className="w-16 h-16 glass-card rounded-2xl flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all duration-300 neon-glow">
                  <FaPhoneAlt size={28} />
                </div>
                <div>
                  <p className="text-text-40 text-sm uppercase tracking-widest font-bold">Call Me</p>
                  <p className="text-xl font-bold group-hover:text-primary transition-colors">+91 7489893420</p>
                </div>
              </a>
            </div>

            <div className="mt-12 flex gap-4">
              <a href={personal.social.github} target="_blank" rel="noopener noreferrer" className="p-4 glass-card rounded-xl text-text-main hover:text-primary transition-all duration-300">
                <FaGithub size={24} />
              </a>
              <a href={personal.social.linkedin} target="_blank" rel="noopener noreferrer" className="p-4 glass-card rounded-xl text-text-main hover:text-primary transition-all duration-300">
                <FaLinkedin size={24} />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card p-6 md:p-10 rounded-3xl border border-border-input relative overflow-hidden"
          >
            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 z-20 bg-dark/90 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6"
              >
                <div className="w-20 h-20 bg-primary/20 text-primary rounded-full flex items-center justify-center mb-6">
                  <FaPaperPlane size={32} />
                </div>
                <h3 className="text-2xl font-bold font-orbitron mb-2">Message Sent!</h3>
                <p className="text-text-60">Thank you for reaching out. I'll get back to you soon.</p>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-text-50 uppercase tracking-[0.2em]">Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your Name"
                  className="w-full bg-bg-input border border-border-input rounded-xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-all text-text-main"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-text-50 uppercase tracking-[0.2em]">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Your Email"
                  className="w-full bg-bg-input border border-border-input rounded-xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-all text-text-main"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-text-50 uppercase tracking-[0.2em]">Message</label>
                <textarea
                  rows="5"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="How can I help you?"
                  className="w-full bg-bg-input border border-border-input rounded-xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-all text-text-main resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-primary text-dark font-black rounded-xl hover:bg-white transition-all duration-300 flex items-center justify-center gap-3 neon-glow group"
              >
                SEND MESSAGE <FaPaperPlane className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
