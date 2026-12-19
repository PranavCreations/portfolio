import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, GitBranch, ArrowRight, Globe, MessageSquare } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    await new Promise(resolve => setTimeout(resolve, 1500));
    setStatus('success');
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            background: 'radial-gradient(ellipse at 50% 50%, rgba(14, 165, 233, 0.08) 0%, transparent 60%)',
          }}
        />
      </div>

      <div className="section-container relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase text-quantum-400 mb-6 glass" style={{
              background: 'rgba(14, 165, 233, 0.1)',
              borderColor: 'rgba(14, 165, 233, 0.2)',
              maxWidth: 'fit-content',
            }}>
              Get In Touch
            </span>
            <h2 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl text-void-100 leading-[1.1] tracking-tight mb-6">
              Let's advance{' '}
              <span className="text-gradient">quantum science</span> together
            </h2>
            <p className="text-lg md:text-xl text-void-400 leading-relaxed font-light mb-10">
              Whether you're a researcher seeking collaboration, a student exploring quantum
              physics, or an organization investigating quantum applications — we'd love
              to hear from you.
            </p>

            <div className="space-y-6 mb-10">
              {[
                { icon: Mail, label: 'Email', value: 'research@quantuminstitute.org', href: 'mailto:research@quantuminstitute.org' },
                { icon: MapPin, label: 'Headquarters', value: 'Cambridge, MA / Zurich / Tokyo', href: null },
                { icon: Phone, label: 'Phone', value: '+1 (617) 555-QUANTUM', href: 'tel:+1617555782686' },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="flex items-start gap-4 group"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 glass"
                    style={{
                      background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.15), rgba(217, 70, 239, 0.1))',
                      borderColor: 'rgba(14, 165, 233, 0.2)',
                    }}
                  >
                    <item.icon className="w-5 h-5 text-quantum-400 group-hover:text-quantum-300 transition-colors" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-void-500 mb-1">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-void-200 hover:text-quantum-400 transition-colors font-medium"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-void-300">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}

              <div className="flex items-center gap-4 pt-6 border-t" style={{ borderColor: 'rgba(255, 255, 255, 0.06)' }}>
                {[
                  { icon: Globe, href: 'https://linkedin.com', label: 'LinkedIn' },
                  { icon: GitBranch, href: 'https://github.com', label: 'GitHub' },
                  { icon: MessageSquare, href: 'https://twitter.com', label: 'Twitter' },
                ].map((social, i) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                    className="w-11 h-11 rounded-xl glass flex items-center justify-center text-void-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all group"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5 transition-transform group-hover:scale-110" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-card p-8"
          >
            <h3 className="font-display font-bold text-2xl text-void-100 mb-6">
              Start a Conversation
            </h3>

            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{
                    background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.2), rgba(16, 185, 129, 0.2))',
                  }}
                >
                  <motion.svg
                    initial={{ rotate: -180, scale: 0 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="w-8 h-8 text-green-400"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </motion.svg>
                </div>
                <h4 className="font-display font-bold text-xl text-void-100 mb-2">
                  Message Sent!
                </h4>
                <p className="text-void-400">
                  Thank you for reaching out. We'll respond within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-void-300 mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full px-4 py-3.5 rounded-xl glass border border-white/10 bg-white/5 text-void-100 placeholder-void-500 focus:outline-none focus:border-quantum-500/50 focus:ring-1 focus:ring-quantum-500/50 transition-all"
                      placeholder="Dr. Jane Smith"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-void-300 mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="w-full px-4 py-3.5 rounded-xl glass border border-white/10 bg-white/5 text-void-100 placeholder-void-500 focus:outline-none focus:border-quantum-500/50 focus:ring-1 focus:ring-quantum-500/50 transition-all"
                      placeholder="jane@university.edu"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-void-300 mb-2"
                  >
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                    className="w-full px-4 py-3.5 rounded-xl glass border border-white/10 bg-white/5 text-void-100 focus:outline-none focus:border-quantum-500/50 focus:ring-1 focus:ring-quantum-500/50 transition-all appearance-none"
                  >
                    <option value="" disabled>Select a topic</option>
                    <option value="collaboration">Research Collaboration</option>
                    <option value="student">Student Opportunities</option>
                    <option value="industry">Industry Partnership</option>
                    <option value="media">Media Inquiry</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-void-300 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full px-4 py-3.5 rounded-xl glass border border-white/10 bg-white/5 text-void-100 placeholder-void-500 focus:outline-none focus:border-quantum-500/50 focus:ring-1 focus:ring-quantum-500/50 transition-all resize-none"
                    placeholder="Describe your research interests, collaboration ideas, or questions..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn-primary w-full group relative overflow-hidden"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {status === 'submitting' ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </span>
                </motion.button>

                <p className="text-center text-xs text-void-500">
                  By submitting, you agree to our{' '}
                  <a href="#" className="text-quantum-400 hover:text-quantum-300 underline">Privacy Policy</a>
                  {' '}and{' '}
                  <a href="#" className="text-quantum-400 hover:text-quantum-300 underline">Terms of Service</a>
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}