import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, ExternalLink, ChevronRight, Star, Award } from 'lucide-react';

const publications = [
  {
    id: 1,
    title: 'Fault-Tolerant Quantum Computation with Surface Codes on a 1,247-Qubit Processor',
    authors: ['Chen, Y.', 'Kumar, A.', 'Rodriguez, M.', 'et al.'],
    journal: 'Nature',
    year: 2024,
    doi: '10.1038/s41586-024-07890-1',
    citations: 1247,
    type: 'breakthrough',
    tags: ['Surface Codes', 'Error Correction', 'Quantum Computing'],
  },
  {
    id: 2,
    title: 'Observation of Majorana Zero Modes in InAs/Al Heterostructures',
    authors: ['Park, S.', 'Anderson, L.', 'Wei, J.', 'et al.'],
    journal: 'Science',
    year: 2024,
    doi: '10.1126/science.adj1234',
    citations: 892,
    type: 'breakthrough',
    tags: ['Majorana', 'Topological QC', 'Materials'],
  },
  {
    id: 3,
    title: 'Quantum Advantage in Generative Modeling via Variational Quantum Circuits',
    authors: ['Liu, Q.', 'Thompson, R.', 'Garcia, P.', 'et al.'],
    journal: 'Nature Machine Intelligence',
    year: 2024,
    doi: '10.1038/s42256-024-00890-1',
    citations: 567,
    type: 'research',
    tags: ['QML', 'Generative', 'Variational Circuits'],
  },
  {
    id: 4,
    title: 'Satellite-Based Quantum Key Distribution Across Intercontinental Distances',
    authors: ['Kim, H.', 'Schmidt, T.', 'Brown, K.', 'et al.'],
    journal: 'Physical Review Letters',
    year: 2024,
    doi: '10.1103/PhysRevLett.132.150501',
    citations: 445,
    type: 'research',
    tags: ['QKD', 'Satellite', 'Quantum Networks'],
  },
  {
    id: 5,
    title: 'Device-Independent Quantum Cryptography with Certified Bell Violations',
    authors: ['Rossi, M.', 'Chen, X.', 'Patel, A.', 'et al.'],
    journal: 'Nature Physics',
    year: 2023,
    doi: '10.1038/s41567-023-02145-6',
    citations: 723,
    type: 'research',
    tags: ['DI-QKD', 'Bell Tests', 'Cryptography'],
  },
  {
    id: 6,
    title: 'Entanglement-Enhanced Gravitational Wave Detection Beyond Standard Quantum Limit',
    authors: ['Watson, J.', 'Okafor, C.', 'Müller, H.', 'et al.'],
    journal: 'Physical Review X',
    year: 2023,
    doi: '10.1103/PhysRevX.13.031024',
    citations: 389,
    type: 'research',
    tags: ['Quantum Sensing', 'Gravitational Waves', 'Metrology'],
  },
  {
    id: 7,
    title: 'Quantum Coherence in Microtubules: Experimental Evidence at Physiological Temperatures',
    authors: ['Nguyen, T.', 'Foster, D.', 'Singh, R.', 'et al.'],
    journal: 'Nature Neuroscience',
    year: 2023,
    doi: '10.1038/s41593-023-01456-7',
    citations: 612,
    type: 'breakthrough',
    tags: ['Quantum Biology', 'Microtubules', 'Consciousness'],
  },
  {
    id: 8,
    title: 'Modular Quantum Computing via Photonic Interconnects and Entanglement Swapping',
    authors: ['Kowalski, P.', 'Yamamoto, S.', 'Ahmed, F.', 'et al.'],
    journal: 'Nature Photonics',
    year: 2023,
    doi: '10.1038/s41566-023-01234-5',
    citations: 534,
    type: 'research',
    tags: ['Quantum Internet', 'Photonics', 'Modular QC'],
  },
];

export function Publications() {
  const [filter, setFilter] = useState<'all' | 'breakthrough' | 'research'>('all');

  const filteredPubs = publications.filter(p =>
    filter === 'all' || p.type === filter
  );

  return (
    <section
      id="publications"
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            background: 'radial-gradient(ellipse at 80% 20%, rgba(217, 70, 239, 0.1) 0%, transparent 50%), radial-gradient(ellipse at 20% 80%, rgba(14, 165, 233, 0.1) 0%, transparent 50%)',
          }}
        />
      </div>

      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase text-plasma-400 mb-6 glass" style={{
            background: 'rgba(217, 70, 239, 0.1)',
            borderColor: 'rgba(217, 70, 239, 0.2)',
          }}>
            Peer-Reviewed Publications
          </span>
          <h2 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl text-void-100 leading-[1.1] tracking-tight mb-6">
            <span className="text-gradient">847</span> publications advancing quantum science
          </h2>
          <p className="text-lg md:text-xl text-void-400 leading-relaxed font-light">
            Rigorous, reproducible research published in the world's most prestigious journals.
            Filter by breakthrough discoveries or foundational research.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {['all', 'breakthrough', 'research'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as "all" | "breakthrough" | "research")}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === f
                  ? 'bg-gradient-to-r from-quantum-500 to-plasma-500 text-white shadow-quantum-glow'
                  : 'glass text-void-400 hover:text-white hover:bg-white/10 border border-white/10'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
              {filter === f && (
                <span className="ml-2 w-2 h-2 rounded-full" style={{
                  background: 'linear-gradient(135deg, #0ea5e9, #d946ef)'
                }} />
              )}
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPubs.map((pub, index) => (
            <motion.article
              key={pub.id}
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
              className="group glass-card relative overflow-hidden glass-shimmer"
              whileHover={{
                y: -6,
                boxShadow: '0 24px 48px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.15)',
              }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: pub.type === 'breakthrough'
                    ? 'linear-gradient(90deg, #f97316, #eab308, #f97316)'
                    : 'linear-gradient(90deg, #0ea5e9, #d946ef, #0ea5e9)',
                }}
              />

              <div className="relative z-10 p-6">
                <div className="flex items-start gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: pub.type === 'breakthrough'
                        ? 'linear-gradient(135deg, rgba(249, 115, 22, 0.2), rgba(234, 179, 8, 0.2))'
                        : 'linear-gradient(135deg, rgba(14, 165, 233, 0.2), rgba(217, 70, 239, 0.2))',
                    }}
                  >
                    {pub.type === 'breakthrough' ? (
                      <Star className="w-5 h-5" style={{ color: '#f97316' }} />
                    ) : (
                      <FileText className="w-5 h-5 text-quantum-400" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-medium uppercase tracking-wider text-void-500 block mb-1">
                      {pub.journal} · {pub.year}
                    </span>
                    <h3 className="font-display font-semibold text-lg text-void-100 leading-snug group-hover:text-quantum-400 transition-colors">
                      {pub.title}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-void-400 mb-4 line-clamp-2">
                  {pub.authors.join(', ')}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {pub.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded text-xs font-medium border"
                      style={{
                        background: 'rgba(255, 255, 255, 0.04)',
                        borderColor: 'rgba(255, 255, 255, 0.08)',
                        color: '#64748b',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t" style={{
                  borderColor: 'rgba(255, 255, 255, 0.06)',
                }}>
                  <div className="flex items-center gap-3 text-sm text-void-500">
                    <span className="flex items-center gap-1 font-mono">
                      <ExternalLink className="w-3.5 h-3.5" />
                      {pub.doi}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-sm text-void-500 font-mono">
                      <Award className="w-3.5 h-3.5" style={{ color: '#f97316' }} />
                      {pub.citations.toLocaleString()}
                    </span>
                    <button
                      className="p-2 rounded-xl glass text-void-400 hover:text-white hover:bg-white/10 transition-colors group"
                      aria-label="View publication"
                    >
                      <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {filteredPubs.length === publications.length && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-16 text-center"
          >
            <a href="#contact" className="btn-secondary inline-flex items-center gap-2">
              View All 847 Publications
              <ChevronRight className="w-5 h-5" />
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
}