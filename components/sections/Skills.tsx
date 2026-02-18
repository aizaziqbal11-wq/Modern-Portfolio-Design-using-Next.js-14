'use client'

import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/lib/useScrollAnimation'

const skillCategories = [
  {
    title: 'Languages',
    icon: '{ }',
    skills: [
      { name: 'Python', level: 95 },
      { name: 'Dart', level: 88 },
      { name: 'TypeScript', level: 85 },
      { name: 'JavaScript', level: 90 },
      { name: 'SQL', level: 80 },
      { name: 'Bash', level: 72 },
    ],
  },
  {
    title: 'Frameworks',
    icon: '⚡',
    skills: [
      { name: 'Flutter', level: 90 },
      { name: 'Next.js', level: 88 },
      { name: 'FastAPI', level: 85 },
      { name: 'React', level: 85 },
      { name: 'TailwindCSS', level: 92 },
      { name: 'Express', level: 75 },
    ],
  },
  {
    title: 'AI / ML',
    icon: '🧠',
    skills: [
      { name: 'LangChain', level: 88 },
      { name: 'PyTorch', level: 80 },
      { name: 'HuggingFace', level: 82 },
      { name: 'OpenAI API', level: 90 },
      { name: 'RAG Pipelines', level: 85 },
      { name: 'NLP', level: 78 },
    ],
  },
  {
    title: 'Backend',
    icon: '⚙️',
    skills: [
      { name: 'PostgreSQL', level: 82 },
      { name: 'MongoDB', level: 78 },
      { name: 'Redis', level: 70 },
      { name: 'Docker', level: 80 },
      { name: 'Firebase', level: 85 },
      { name: 'REST APIs', level: 92 },
    ],
  },
  {
    title: 'Networking',
    icon: '🔗',
    skills: [
      { name: 'TCP/IP', level: 85 },
      { name: 'Linux Admin', level: 80 },
      { name: 'Nginx', level: 75 },
      { name: 'WebSockets', level: 82 },
      { name: 'CI/CD', level: 78 },
      { name: 'Cloud Platforms', level: 75 },
    ],
  },
]

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const { ref, isInView } = useScrollAnimation(0.1)
  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between text-xs">
        <span className="text-text-secondary">{name}</span>
        <span className="font-mono text-accent">{level}%</span>
      </div>
      <div className="h-1 bg-border rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2"
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="skills" className="py-32 relative bg-surface/50">
      <div className="absolute left-0 top-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute left-0 bottom-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* Background orb */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/3 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-16"
        >
          <span className="font-mono text-xs text-accent tracking-widest">02.</span>
          <span className="font-mono text-xs text-text-secondary tracking-widest uppercase">Skills</span>
          <span className="flex-1 h-px bg-border max-w-[80px]" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold mb-16"
        >
          My <span className="gradient-text">Toolkit</span>
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + ci * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass-light rounded-2xl p-6 transition-shadow duration-300 hover:shadow-xl hover:shadow-accent/5 hover:border-accent/25"
            >
              {/* Card header */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{cat.icon}</span>
                <h3 className="font-semibold text-text-primary">{cat.title}</h3>
              </div>

              {/* Skills */}
              <div className="space-y-4">
                {cat.skills.map((skill, si) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={0.2 + ci * 0.05 + si * 0.05}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
