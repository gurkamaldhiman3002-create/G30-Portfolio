'use client'

import { useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

interface SkillGroup {
  category: string
  emoji: string
  skills: string[]
  color: string
}

const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    emoji: '⌨️',
    skills: ['JavaScript', 'TypeScript', 'Python', 'SQL', 'HTML', 'CSS'],
    color: '#C084FC',
  },
  {
    category: 'Frontend',
    emoji: '🎨',
    skills: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Three.js', 'Radix UI'],
    color: '#A855F7',
  },
  {
    category: 'Backend',
    emoji: '⚙️',
    skills: ['FastAPI', 'Node.js', 'REST APIs', 'SQLAlchemy', 'Alembic', 'Pydantic'],
    color: '#7C3AED',
  },
  {
    category: 'Databases',
    emoji: '🗄️',
    skills: ['PostgreSQL', 'Supabase', 'Redis', 'SQLite'],
    color: '#6D28D9',
  },
  {
    category: 'DevOps & Tools',
    emoji: '🛠️',
    skills: ['Docker', 'GitHub Actions', 'Railway', 'Vercel', 'Git', 'CI/CD', 'Linux'],
    color: '#8B5CF6',
  },
  {
    category: 'Testing & QA',
    emoji: '🧪',
    skills: ['Pytest', 'Unit Testing', 'Integration Testing', 'Postman', 'QA Workflows'],
    color: '#9333EA',
  },
]

function SkillTag({
  skill,
  color,
  delay,
}: {
  skill: string
  color: string
  delay: number
}) {
  const [hovered, setHovered] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.span
      initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
      whileHover={shouldReduceMotion ? {} : { scale: 1.08, y: -2 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium cursor-default select-none transition-all duration-200"
      style={{
        background: hovered ? `${color}22` : 'rgba(10, 5, 16, 0.7)',
        border: `1px solid ${hovered ? color + '55' : 'rgba(124,58,237,0.2)'}`,
        color: hovered ? color : 'rgba(224,224,255,0.65)',
        boxShadow: hovered ? `0 0 12px ${color}33, 0 4px 16px rgba(0,0,0,0.3)` : 'none',
        fontFamily: 'var(--font-body)',
        transition: 'all 0.2s ease',
      }}
    >
      {skill}
    </motion.span>
  )
}

function CategorySection({
  group,
  groupIndex,
  inView,
}: {
  group: SkillGroup
  groupIndex: number
  inView: boolean
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={shouldReduceMotion ? {} : { opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: groupIndex * 0.08,
        duration: 0.7,
        ease: 'easeOut',
      }}
      className="relative p-6 rounded-2xl"
      style={{
        background: 'rgba(8, 4, 14, 0.6)',
        border: '1px solid rgba(124, 58, 237, 0.12)',
      }}
    >
      {/* Category header */}
      <div className="flex items-center gap-3 mb-5">
        <span className="text-xl" role="img" aria-hidden="true">
          {group.emoji}
        </span>
        <h3
          className="text-sm font-bold tracking-widest uppercase"
          style={{ color: group.color, fontFamily: 'var(--font-heading)' }}
        >
          {group.category}
        </h3>
        <div
          className="flex-1 h-px"
          style={{
            background: `linear-gradient(90deg, ${group.color}40, transparent)`,
          }}
        />
      </div>

      {/* Skills */}
      {inView && (
        <div className="flex flex-wrap gap-2">
          {group.skills.map((skill, i) => (
            <SkillTag
              key={skill}
              skill={skill}
              color={group.color}
              delay={groupIndex * 0.05 + i * 0.04}
            />
          ))}
        </div>
      )}
    </motion.div>
  )
}

export default function Skills() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const headerRef = useRef<HTMLDivElement>(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' })
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="skills"
      ref={ref}
      className="section-padding relative"
      aria-label="Technical skills"
    >
      {/* Background decoration */}
      <div
        className="absolute bottom-0 left-1/2 w-96 h-96 rounded-full pointer-events-none -translate-x-1/2"
        style={{
          background: 'radial-gradient(circle, rgba(124,58,237,0.04) 0%, transparent 70%)',
          transform: 'translateX(-50%) translateY(30%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          ref={headerRef}
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-16"
        >
          <p
            className="text-xs font-semibold tracking-[0.3em] uppercase text-[#7C3AED] mb-3"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Tech Stack
          </p>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#E0E0FF] leading-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Tools of the
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #C084FC 0%, #7C3AED 60%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              trade.
            </span>
          </h2>
        </motion.div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {skillGroups.map((group, i) => (
            <CategorySection
              key={group.category}
              group={group}
              groupIndex={i}
              inView={inView}
            />
          ))}
        </div>

        {/* Proficiency note */}
        <motion.p
          initial={shouldReduceMotion ? {} : { opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-10 text-center text-xs text-[rgba(224,224,255,0.3)] tracking-wide"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Always learning — this list grows weekly.
        </motion.p>
      </div>
    </section>
  )
}
