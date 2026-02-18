'use client'

import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/lib/useScrollAnimation'

const highlights = [
  { icon: '🤖', label: 'AI / ML', desc: 'RAG pipelines, LLMs, NLP systems' },
  { icon: '📱', label: 'Flutter', desc: 'Cross-platform mobile apps' },
  { icon: '🌐', label: 'Web Dev', desc: 'Full-stack modern applications' },
  { icon: '🔗', label: 'Networking', desc: 'Protocols, infrastructure & DevOps' },
]

export default function About() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="about" className="py-32 relative">
      {/* Background accent */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container" ref={ref}>
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-16"
        >
          <span className="font-mono text-xs text-accent tracking-widest">01.</span>
          <span className="font-mono text-xs text-text-secondary tracking-widest uppercase">About Me</span>
          <span className="flex-1 h-px bg-border max-w-[80px]" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Bio text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Building things that
              <span className="gradient-text"> matter</span>
            </h2>
            <div className="space-y-4 text-text-secondary leading-relaxed">
              <p>
                I'm a software engineer with a deep passion for artificial intelligence and mobile development.
                My journey spans designing intelligent chatbots, building cross-platform Flutter apps,
                and architecting robust web systems.
              </p>
              <p>
                I enjoy working at the intersection of cutting-edge AI research and practical product
                development — creating systems that are not just functional, but genuinely intelligent.
              </p>
              <p>
                When I'm not coding, I'm exploring the latest in ML research, contributing to open-source,
                or experimenting with new networking architectures.
              </p>
            </div>

            {/* Tech line */}
            <div className="mt-8 flex flex-wrap gap-2">
              {['Python', 'Dart', 'TypeScript', 'Next.js', 'FastAPI', 'PyTorch'].map((t) => (
                <span key={t} className="font-mono text-xs px-3 py-1.5 glass border border-border rounded text-accent">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Highlight cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((h, i) => (
              <motion.div
                key={h.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="glass-light rounded-xl p-5 cursor-default transition-shadow duration-300 hover:shadow-lg hover:shadow-accent/10 hover:border-accent/30"
              >
                <span className="text-3xl mb-3 block">{h.icon}</span>
                <h3 className="font-semibold text-text-primary mb-1">{h.label}</h3>
                <p className="text-xs text-text-secondary leading-relaxed">{h.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
