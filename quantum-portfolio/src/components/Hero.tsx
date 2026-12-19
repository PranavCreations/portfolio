import { motion } from 'framer-motion';
import { ArrowRight, Atom, FlaskConical, Cpu, Globe } from 'lucide-react';

const researchAreas = [
  { icon: Atom, label: 'Quantum Computing', description: 'Fault-tolerant quantum algorithms' },
  { icon: FlaskConical, label: 'Quantum Materials', description: 'Topological superconductors' },
  { icon: Cpu, label: 'Quantum ML', description: 'Quantum-enhanced neural networks' },
  { icon: Globe, label: 'Quantum Networks', description: 'Entanglement distribution protocols' },
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-void-gradient" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: 'radial-gradient(ellipse 80% 50% at 50% 20%, rgba(14, 165, 233, 0.15) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="relative section-container py-20 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div
            className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8"
            style={{ maxWidth: 'fit-content' }}
          >
            <motion.span
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full"
              style={{ background: 'linear-gradient(135deg, #0ea5e9, #d946ef)' }}
            />
            <span className="text-xs font-medium text-void-300 tracking-widest uppercase">
              Quantum Research Institute
            </span>
            <motion.span
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              className="w-2 h-2 rounded-full"
              style={{ background: 'linear-gradient(135deg, #d946ef, #f97316)' }}
            />
          </motion.div>

          <motion.h1
            className="font-display font-extrabold text-5xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight mb-6"
          >
            <span className="block text-void-100">Unlocking the</span>
            <span className="block text-gradient">Quantum Realm</span>
            <span className="block text-void-300 text-2xl md:text-3xl lg:text-4xl font-medium mt-2 tracking-normal">
              Where computation meets fundamental physics
            </span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-void-400 max-w-2xl mx-auto mb-10 leading-relaxed font-light"
          >
            Pioneering fault-tolerant quantum computing, topological materials,
            and quantum-enhanced AI. Advancing humanity's computational frontier
            through rigorous science and engineering excellence.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <motion.a
              href="#research"
              className="btn-primary group relative overflow-hidden"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                Explore Research
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </span>
              <div
                className="absolute inset-0 bg-gradient-to-r from-quantum-400 to-plasma-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
            </motion.a>
            <motion.a
              href="#publications"
              className="btn-secondary group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              View Publications
            </motion.a>
          </motion.div>

          <motion.div
            className="flex items-center justify-center gap-12 text-void-500 font-mono text-sm"
          >
            {researchAreas.map((area) => (
              <motion.div
                key={area.label}
                className="flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
              >
                <area.icon className="w-5 h-5 text-quantum-400" aria-hidden="true" />
                <span className="hidden md:inline">{area.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <motion.p
            className="text-xs text-void-500 uppercase tracking-widest font-medium"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Scroll to discover
          </motion.p>
          <motion.div
            className="w-6 h-10 border border-white/20 rounded-full flex justify-center pt-2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: 'linear-gradient(135deg, #0ea5e9, #d946ef)' }}
            />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
          className="absolute bottom-8 left-8 right-8 md:left-12 md:right-12 hidden lg:flex items-center justify-between"
        >
          <motion.div
            className="glass-card flex items-center gap-4 min-w-[200px]"
            whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(14, 165, 233, 0.2)' }}
          >
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{
              background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.2), rgba(217, 70, 239, 0.2))'
            }}>
              <Atom className="w-6 h-6 text-quantum-400" />
            </div>
            <div>
              <p className="text-xs text-void-500 uppercase tracking-wider">Active Qubits</p>
              <p className="font-display font-bold text-2xl text-void-100">1,247</p>
            </div>
          </motion.div>

          <motion.div
            className="glass-card flex items-center gap-4 min-w-[200px]"
            whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(217, 70, 239, 0.2)' }}
          >
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{
              background: 'linear-gradient(135deg, rgba(217, 70, 239, 0.2), rgba(249, 115, 22, 0.2))'
            }}>
              <FlaskConical className="w-6 h-6 text-plasma-400" />
            </div>
            <div>
              <p className="text-xs text-void-500 uppercase tracking-wider">Publications</p>
              <p className="font-display font-bold text-2xl text-void-100">847</p>
            </div>
          </motion.div>

          <motion.div
            className="glass-card flex items-center gap-4 min-w-[200px]"
            whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(249, 115, 22, 0.2)' }}
          >
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{
              background: 'linear-gradient(135deg, rgba(249, 115, 22, 0.2), rgba(34, 211, 238, 0.2))'
            }}>
              <Cpu className="w-6 h-6 text-orange-400" />
            </div>
            <div>
              <p className="text-xs text-void-500 uppercase tracking-wider">Researchers</p>
              <p className="font-display font-bold text-2xl text-void-100">234</p>
            </div>
          </motion.div>

          <motion.div
            className="glass-card flex items-center gap-4 min-w-[200px]"
            whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(34, 211, 238, 0.2)' }}
          >
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{
              background: 'linear-gradient(135deg, rgba(34, 211, 238, 0.2), rgba(14, 165, 233, 0.2))'
            }}>
              <Globe className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <p className="text-xs text-void-500 uppercase tracking-wider">Countries</p>
              <p className="font-display font-bold text-2xl text-void-100">47</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}