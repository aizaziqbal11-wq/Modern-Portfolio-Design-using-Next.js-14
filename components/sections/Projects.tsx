'use client'

import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/lib/useScrollAnimation'

const projects = [
  {
    number: '01',
    title: 'Smart Talk AI Chatbot',
    description:
      'An intelligent conversational AI built with LangChain and GPT-4. Features context-aware memory, multi-turn conversations, and a polished Flutter mobile UI with real-time streaming responses.',
    stack: ['Python', 'LangChain', 'Flutter', 'FastAPI', 'OpenAI'],
    github: 'https://github.com',
    featured: true,
    color: '#6366f1',
  },
  {
    number: '02',
    title: 'Medical AI Chatbot (RAG-Based)',
    description:
      'A domain-specific medical assistant using Retrieval-Augmented Generation. Ingests medical documents into a vector database and provides accurate, cited responses using HuggingFace embeddings.',
    stack: ['Python', 'RAG', 'FAISS', 'HuggingFace', 'FastAPI'],
    github: 'https://github.com',
    featured: true,
    color: '#10b981',
  },
  {
    number: '03',
    title: 'AI Teacher Evaluation System',
    description:
      'An automated evaluation platform using NLP to analyze teaching performance through student feedback, classroom recordings, and assessment data. Generates detailed reports and improvement suggestions.',
    stack: ['Python', 'NLP', 'React', 'PostgreSQL', 'Docker'],
    github: 'https://github.com',
    featured: false,
    color: '#f59e0b',
  },
  {
    number: '04',
    title: 'Web Development Projects',
    description:
      'A collection of full-stack web applications including e-commerce platforms, SaaS dashboards, and REST APIs. Built with modern tech stacks emphasizing performance and scalability.',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind'],
    github: 'https://github.com',
    featured: false,
    color: '#a78bfa',
  },
]

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const { ref, isInView } = useScrollAnimation(0.1)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      whileHover={{ y: -6, scale: 1.01 }}
      className="group relative glass-light rounded-2xl p-7 overflow-hidden transition-all duration-500 hover:shadow-2xl cursor-default"
      style={{ '--project-color': project.color } as React.CSSProperties}
    >
      {/* Glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
        style={{
          boxShadow: `inset 0 0 60px ${project.color}15, 0 0 60px ${project.color}10`,
          border: `1px solid ${project.color}30`,
        }}
      />

      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }}
      />

      {/* Number */}
      <div
        className="font-mono text-6xl font-bold opacity-10 group-hover:opacity-20 transition-opacity duration-300 absolute top-4 right-6 select-none"
        style={{ color: project.color }}
      >
        {project.number}
      </div>

      {/* Featured badge */}
      {project.featured && (
        <span
          className="inline-flex items-center gap-1 text-xs font-mono px-2.5 py-1 rounded-full mb-4 border"
          style={{ color: project.color, borderColor: `${project.color}40`, background: `${project.color}10` }}
        >
          ★ Featured
        </span>
      )}

      <h3 className="text-xl font-bold text-text-primary mb-3 group-hover:gradient-text transition-all duration-300">
        {project.title}
      </h3>

      <p className="text-text-secondary text-sm leading-relaxed mb-6">
        {project.description}
      </p>

      {/* Stack tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="font-mono text-xs px-2.5 py-1 rounded border border-border text-text-secondary bg-background/50"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center gap-4 pt-4 border-t border-border/50">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors group/link"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
          </svg>
          GitHub
          <span className="group-hover/link:translate-x-0.5 transition-transform inline-block">→</span>
        </a>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="projects" className="py-32 relative">
      {/* Background accent */}
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-accent-2/5 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-16"
        >
          <span className="font-mono text-xs text-accent tracking-widest">03.</span>
          <span className="font-mono text-xs text-text-secondary tracking-widest uppercase">Projects</span>
          <span className="flex-1 h-px bg-border max-w-[80px]" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          Things I've <span className="gradient-text">Built</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-text-secondary mb-16 max-w-xl"
        >
          A selection of projects that showcase my skills across AI, mobile, and web development.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-14"
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-text-secondary hover:text-accent transition-colors font-mono text-sm group"
          >
            View more on GitHub
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
