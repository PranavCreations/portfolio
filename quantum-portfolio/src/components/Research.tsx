import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Atom, FlaskConical, Cpu, Globe, Shield, Zap, Brain, Network } from 'lucide-react';

const researchFields = [
  {
    icon: Atom,
    title: 'Quantum Computing',
    subtitle: 'Fault-Tolerant Architectures',
    description: 'Developing surface codes, cat codes, and bosonic codes for error-corrected quantum computation. Our 1,247-qubit processor achieves 99.9% two-qubit fidelity.',
    metrics: ['99.9% fidelity', '1,247 qubits', 'Surface code ready'],
    color: 'from-quantum-500 to-cyan-500',
    glow: 'quantum-glow',
  },
  {
    icon: FlaskConical,
    title: 'Quantum Materials',
    subtitle: 'Topological Superconductors',
    description: 'Engineering Majorana zero modes in semiconductor-superconductor heterostructures. Realizing non-Abelian anyons for topological quantum computation.',
    metrics: ['Majorana observed', '10mK base temp', 'InAs/Al epitaxy'],
    color: 'from-plasma-500 to-pink-500',
    glow: 'plasma-glow',
  },
  {
    icon: Cpu,
    title: 'Quantum Machine Learning',
    subtitle: 'Quantum-Enhanced AI',
    description: 'Quantum kernels, variational quantum circuits, and quantum neural networks. Demonstrating quantum advantage in generative modeling and optimization.',
    metrics: ['QSVM advantage', 'QNN training', 'Generative QML'],
    color: 'from-orange-500 to-red-500',
    glow: 'plasma-glow',
  },
  {
    icon: Globe,
    title: 'Quantum Networks',
    subtitle: 'Entanglement Distribution',
    description: 'Building quantum repeaters, satellite-based QKD, and metropolitan quantum networks. 47-node testbed spanning three continents.',
    metrics: ['47 nodes', '3 continents', 'Satellite QKD'],
    color: 'from-cyan-500 to-blue-500',
    glow: 'quantum-glow',
  },
  {
    icon: Shield,
    title: 'Quantum Cryptography',
    subtitle: 'Post-Quantum Security',
    description: 'Device-independent QKD, measurement-device-independent protocols, and quantum random number generators certified by Bell violations.',
    metrics: ['DI-QKD ready', 'Bell certified', '1 Gbps QRNG'],
    color: 'from-emerald-500 to-teal-500',
    glow: 'quantum-glow',
  },
  {
    icon: Zap,
    title: 'Quantum Sensing',
    subtitle: 'Heisenberg-Limited Metrology',
    description: 'Entanglement-enhanced sensors for gravitational wave detection, dark matter searches, and navigation-free positioning. Beating the standard quantum limit.',
    metrics: ['10 dB squeezing', 'GW detection', 'Inertial nav'],
    color: 'from-amber-500 to-orange-500',
    glow: 'plasma-glow',
  },
  {
    icon: Brain,
    title: 'Quantum Neuroscience',
    subtitle: 'Quantum Effects in Biology',
    description: 'Investigating quantum coherence in microtubules, avian magnetoreception, and olfactory sensing. Bridging quantum physics and neuroscience.',
    metrics: ['Microtubule coherence', 'Bird navigation', 'Quantum smell'],
    color: 'from-violet-500 to-purple-500',
    glow: 'plasma-glow',
  },
  {
    icon: Network,
    title: 'Quantum Internet',
    subtitle: 'Distributed Quantum Computing',
    description: 'Modular quantum computing via photonic interconnects, entanglement swapping, and quantum error correction across network nodes.',
    metrics: ['Photonic links', 'Entanglement swap', 'Modular QC'],
    color: 'from-indigo-500 to-blue-500',
    glow: 'quantum-glow',
  },
];

export function Research() {
  return (
    <section
      id="research"
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            background: 'radial-gradient(ellipse at 20% 20%, rgba(14, 165, 233, 0.1) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(217, 70, 239, 0.1) 0%, transparent 50%)',
          }}
        />
      </div>

      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase text-quantum-400 mb-6 glass" style={{
            background: 'rgba(14, 165, 233, 0.1)',
            borderColor: 'rgba(14, 165, 233, 0.2)',
          }}>
            Research Frontiers
          </span>
          <h2 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl text-void-100 leading-[1.1] tracking-tight mb-6">
            Pushing the boundaries of{' '}
            <span className="text-gradient">quantum science</span>
          </h2>
          <p className="text-lg md:text-xl text-void-400 leading-relaxed font-light">
            Eight interconnected research programs advancing quantum computing, materials,
            networks, and sensing. Each breakthrough builds on the others.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {researchFields.map((field, index) => (
            <motion.article
              key={field.title}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
              className="group relative glass-card h-full overflow-hidden glass-shimmer"
              style={{
                boxShadow: `0 8px 32px rgba(0, 0, 0, 0.37), 0 0 0 1px rgba(255, 255, 255, 0.05)`,
              }}
              whileHover={{
                y: -8,
                boxShadow: `0 24px 48px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.15), 0 0 60px rgba(14, 165, 233, 0.15)`,
              }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(135deg, ${field.color.replace('from-', '').replace('to-', '')} 0%, transparent 50%)`,
                }}
              />
              <div className="relative z-10 h-full flex flex-col">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6" style={{
                  background: `linear-gradient(135deg, ${field.color})`,
                }}>
                  <field.icon className="w-7 h-7 text-white" aria-hidden="true" />
                </div>

                <div className="mb-4">
                  <h3 className="font-display font-bold text-xl text-void-100 mb-1">
                    {field.title}
                  </h3>
                  <p className="text-sm text-void-400 font-medium">{field.subtitle}</p>
                </div>

                <p className="text-void-400 text-sm leading-relaxed mb-6 flex-1">
                  {field.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {field.metrics.map((metric, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full text-xs font-medium border"
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        borderColor: 'rgba(255, 255, 255, 0.1)',
                        color: '#94a3b8',
                      }}
                    >
                      {metric}
                    </span>
                  ))}
                </div>

                <motion.button
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-ghost w-full justify-start group relative overflow-hidden"
                  style={{ borderColor: 'rgba(255, 255, 255, 0.15)' }}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Explore {field.title}
                    <motion.span
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </span>
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <a href="#publications" className="btn-primary inline-flex items-center gap-2">
            View All Research Publications
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

