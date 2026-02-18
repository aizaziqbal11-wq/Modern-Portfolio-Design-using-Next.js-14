'use client'

import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }
  })
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background gradient mesh */}
      <div className="absolute inset-0 bg-gradient-mesh pointer-events-none" />

      {/* Animated orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-accent/5 blur-3xl animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-accent-2/5 blur-3xl animate-pulse-slow pointer-events-none" style={{ animationDelay: '2s' }} />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(99,102,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="section-container relative z-10 pt-24">
        {/* Pill badge */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-accent/20 text-xs font-mono text-accent mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Available for opportunities
        </motion.div>

        {/* Name */}
        <motion.h1
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-6xl md:text-8xl lg:text-9xl font-bold leading-none tracking-tight mb-4"
        >
          <span className="text-text-primary">Your</span>
          <br />
          <span className="gradient-text">Name</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex items-center gap-3 mb-6"
        >
          <span className="h-px w-8 bg-accent" />
          <p className="font-mono text-sm md:text-base text-text-secondary tracking-widest uppercase">
            Software Engineer | AI & Mobile Developer
          </p>
        </motion.div>

        {/* Description */}
        <motion.p
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="max-w-xl text-text-secondary text-lg leading-relaxed mb-10"
        >
          I craft intelligent software experiences — from AI-powered applications
          to cross-platform mobile apps and scalable web systems.
          Turning complex problems into elegant solutions.
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex flex-wrap gap-4"
        >
          <a
            href="#projects"
            className="group px-8 py-3.5 bg-accent text-white rounded font-medium transition-all duration-300 hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/25 hover:-translate-y-0.5"
          >
            View Projects
            <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </a>
          <a
            href="#contact"
            className="px-8 py-3.5 glass border border-border text-text-primary rounded font-medium transition-all duration-300 hover:border-accent/50 hover:-translate-y-0.5"
          >
            Get in touch
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          custom={5}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex gap-12 mt-16 pt-12 border-t border-border/50"
        >
          {[
            { num: '3+', label: 'Years Experience' },
            { num: '15+', label: 'Projects Built' },
            { num: '5+', label: 'AI Systems' },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-bold gradient-text">{s.num}</div>
              <div className="text-xs text-text-secondary mt-1 tracking-wide">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-mono text-text-secondary tracking-widest">SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-10 bg-gradient-to-b from-accent to-transparent"
        />
      </motion.div>
    </section>
  )
}
