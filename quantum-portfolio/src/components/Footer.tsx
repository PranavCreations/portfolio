import { motion } from 'framer-motion';
import { GitBranch, Mail, MapPin, Phone, Globe, MessageSquare } from 'lucide-react';

const footerLinks = {
  Research: [
    { label: 'Quantum Computing', href: '#' },
    { label: 'Quantum Materials', href: '#' },
    { label: 'Quantum ML', href: '#' },
    { label: 'Quantum Networks', href: '#' },
    { label: 'Quantum Sensing', href: '#' },
  ],
  Resources: [
    { label: 'Publications', href: '#publications' },
    { label: 'Open Data', href: '#' },
    { label: 'Software', href: '#' },
    { label: 'Documentation', href: '#' },
    { label: 'Blog', href: '#' },
  ],
  Organization: [
    { label: 'About Us', href: '#' },
    { label: 'Team', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Partners', href: '#' },
    { label: 'Press', href: '#' },
  ],
  Connect: [
    { label: 'Contact', href: '#contact' },
    { label: 'Newsletter', href: '#' },
    { label: 'Events', href: '#' },
    { label: 'Seminars', href: '#' },
    { label: 'Outreach', href: '#' },
  ],
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t overflow-hidden" style={{
      borderColor: 'rgba(255, 255, 255, 0.04)',
    }}>
      <div className="absolute inset-0 -z-10 opacity-20" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 50% 0%, rgba(14, 165, 233, 0.08) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="section-container relative py-16 lg:py-24">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-3 mb-6">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="w-10 h-10 rounded-xl"
                style={{
                  background: 'linear-gradient(135deg, #0ea5e9 0%, #d946ef 50%, #f97316 100%)',
                }}
              >
                <div className="absolute inset-1.5 bg-void-950 rounded-xl flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-quantum-400"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                  </svg>
                </div>
              </motion.div>
              <span className="font-display font-bold text-xl bg-gradient-to-r from-void-100 to-quantum-300 bg-clip-text text-transparent">
                QUANTUM
              </span>
            </div>
            <p className="text-void-400 text-sm leading-relaxed mb-6 font-light">
              Advancing quantum science through rigorous research, open collaboration,
              and engineering excellence. Building the quantum future.
            </p>
            <div className="flex items-center gap-4">
              {[
                { icon: Globe, href: 'https://linkedin.com', color: '#0077b5' },
                { icon: GitBranch, href: 'https://github.com', color: '#ffffff' },
                { icon: MessageSquare, href: 'https://twitter.com', color: '#1da1f2' },
              ].map((social, i) => (
                <motion.a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  className="w-10 h-10 rounded-xl glass flex items-center justify-center text-void-400 hover:text-white hover:bg-white/10 transition-all group"
                  aria-label={social.icon.displayName || 'Social'}
                  style={{
                    borderColor: 'rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <social.icon className="w-5 h-5 transition-transform group-hover:scale-110" style={{ color: social.color }} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {Object.entries(footerLinks).map(([category, links], catIndex) => (
            <motion.nav
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 + catIndex * 0.08 }}
              aria-label={category}
            >
              <h4 className="font-display font-semibold text-void-100 mb-4 tracking-tight">
                {category}
              </h4>
              <ul className="space-y-3" role="list">
                {links.map((link, linkIndex) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.15 + catIndex * 0.08 + linkIndex * 0.03 }}
                  >
                    <a
                      href={link.href}
                      className="text-sm text-void-400 hover:text-quantum-400 transition-colors group relative"
                    >
                      <span className="relative z-10">{link.label}</span>
                      <span
                        className="absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full"
                        style={{
                          background: 'linear-gradient(90deg, #0ea5e9, #d946ef)',
                        }}
                      />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.nav>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-6"
          style={{ borderColor: 'rgba(255, 255, 255, 0.04)' }}
        >
          <p className="text-sm text-void-500 font-light">
            © {currentYear} Quantum Research Institute. All rights reserved.
          </p>

          <div className="flex items-center gap-6 md:gap-8 text-sm text-void-500">
            <a href="#" className="hover:text-quantum-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-quantum-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-quantum-400 transition-colors">Cookie Policy</a>
            <a href="#" className="hover:text-quantum-400 transition-colors">Accessibility</a>
          </div>

          <div className="flex items-center gap-4 text-sm text-void-500">
            {[
              { icon: MapPin, text: 'Cambridge, MA' },
              { icon: Mail, text: 'research@quantuminstitute.org' },
              { icon: Phone, text: '+1 (617) 555-QUANTUM' },
            ].map((item) => (
              <span key={item.text} className="flex items-center gap-1.5">
                <item.icon className="w-4 h-4" />
                {item.text}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}