'use client'

import { useRef, useState, useCallback } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ExternalLink, Layers } from 'lucide-react'
import { GitHubIcon } from '@/components/icons'

interface Project {
  title: string
  tagline: string
  description: string
  stack: string[]
  liveUrl: string
  githubUrl?: string
  accentColor: string
  glowColor: string
  badge: string
}

const projects: Project[] = [
  {
    title: 'RigCheck QA',
    tagline: 'Hardware Quality Operations Platform',
    description:
      'A full-stack quality assurance platform for hardware operations teams. Features real-time QA workflows, batch tracking, technician dashboards, and automated reporting. Architected with a FastAPI backend, PostgreSQL database with Alembic migrations, and containerized with Docker. CI/CD via GitHub Actions, deployed on Railway + Vercel.',
    stack: ['Next.js', 'React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'Docker', 'GitHub Actions', 'Railway'],
    liveUrl: 'https://rigcheck-qa.vercel.app',
    accentColor: '#7C3AED',
    glowColor: 'rgba(124, 58, 237, 0.3)',
    badge: 'Full-Stack',
  },
  {
    title: 'Pearl Dental Clinic',
    tagline: 'Production Website for a Dental Practice',
    description:
      'A production patient-facing website for a real dental clinic in India. Built features including online appointment booking via FullCalendar, an AI-powered patient assistant using OpenAI API, transactional emails with Resend, and a Supabase-backed admin portal. Live with real patients booking daily.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'OpenAI API', 'Resend', 'FullCalendar', 'Vercel'],
    liveUrl: 'https://pearldentalpatiala.in',
    accentColor: '#A855F7',
    glowColor: 'rgba(168, 85, 247, 0.3)',
    badge: 'Production',
  },
]

function TiltCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const inView = useInView(cardRef, { once: true, margin: '-60px' })
  const shouldReduceMotion = useReducedMotion()
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (shouldReduceMotion || !cardRef.current) return
      const rect = cardRef.current.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      setTilt({ x: y * -10, y: x * 10 })
    },
    [shouldReduceMotion]
  )

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 })
    setIsHovered(false)
  }, [])

  return (
    <motion.div
      ref={cardRef}
      initial={shouldReduceMotion ? {} : { opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: index * 0.15,
        duration: 0.8,
        ease: 'easeOut',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: isHovered
          ? 'transform 0.1s ease'
          : 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
        willChange: 'transform',
      }}
      className="relative group cursor-default"
    >
      <div
        className="relative rounded-2xl overflow-hidden h-full"
        style={{
          background: 'linear-gradient(145deg, rgba(13,8,20,0.95), rgba(8,4,14,0.98))',
          border: `1px solid ${isHovered ? project.accentColor + '55' : 'rgba(124,58,237,0.12)'}`,
          boxShadow: isHovered
            ? `0 20px 60px ${project.glowColor}, 0 0 0 1px ${project.accentColor}22`
            : '0 8px 30px rgba(0,0,0,0.4)',
          transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
        }}
      >
        {/* Top accent bar */}
        <div
          className="h-1 w-full"
          style={{
            background: `linear-gradient(90deg, ${project.accentColor}, transparent)`,
            opacity: isHovered ? 1 : 0.4,
            transition: 'opacity 0.3s ease',
          }}
        />

        {/* Shimmer overlay on hover */}
        <div
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 50% 0%, ${project.glowColor.replace('0.3', '0.07')}, transparent 60%)`,
          }}
          aria-hidden="true"
        />

        <div className="p-8 md:p-10">
          {/* Badge + icon row */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center"
                style={{
                  background: `${project.accentColor}20`,
                  border: `1px solid ${project.accentColor}40`,
                }}
              >
                <Layers size={20} style={{ color: project.accentColor }} />
              </div>
              <span
                className="text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full"
                style={{
                  background: `${project.accentColor}18`,
                  border: `1px solid ${project.accentColor}35`,
                  color: project.accentColor,
                  fontFamily: 'var(--font-body)',
                }}
              >
                {project.badge}
              </span>
            </div>

            {/* Links */}
            <div className="flex items-center gap-2">
              {project.githubUrl && (
                <motion.a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} source code`}
                  whileHover={shouldReduceMotion ? {} : { scale: 1.1 }}
                  whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                  className="p-2 rounded-lg transition-all duration-200"
                  style={{
                    background: 'rgba(124,58,237,0.08)',
                    border: '1px solid rgba(124,58,237,0.2)',
                    color: 'rgba(224,224,255,0.5)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#E0E0FF'
                    e.currentTarget.style.borderColor = 'rgba(124,58,237,0.4)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(224,224,255,0.5)'
                    e.currentTarget.style.borderColor = 'rgba(124,58,237,0.2)'
                  }}
                >
                  <GitHubIcon size={16} />
                </motion.a>
              )}
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.title} live site`}
                whileHover={shouldReduceMotion ? {} : { scale: 1.1 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                className="p-2 rounded-lg transition-all duration-200"
                style={{
                  background: `${project.accentColor}15`,
                  border: `1px solid ${project.accentColor}30`,
                  color: project.accentColor,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = `${project.accentColor}25`
                  e.currentTarget.style.borderColor = `${project.accentColor}55`
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = `${project.accentColor}15`
                  e.currentTarget.style.borderColor = `${project.accentColor}30`
                }}
              >
                <ExternalLink size={16} />
              </motion.a>
            </div>
          </div>

          {/* Title + tagline */}
          <h3
            className="text-2xl md:text-3xl font-bold text-[#E0E0FF] mb-1.5 leading-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {project.title}
          </h3>
          <p
            className="text-sm font-medium mb-5"
            style={{ color: project.accentColor, fontFamily: 'var(--font-body)' }}
          >
            {project.tagline}
          </p>

          {/* Description */}
          <p
            className="text-sm md:text-base leading-relaxed text-[rgba(224,224,255,0.55)] mb-8"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {project.description}
          </p>

          {/* Stack tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="text-xs px-3 py-1 rounded-full font-medium"
                style={{
                  background: 'rgba(124,58,237,0.1)',
                  border: '1px solid rgba(124,58,237,0.2)',
                  color: '#C084FC',
                  fontFamily: 'var(--font-body)',
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Live link CTA */}
          <motion.a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
            className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-xl transition-all duration-300"
            style={{
              background: `linear-gradient(135deg, ${project.accentColor}, ${project.accentColor}88)`,
              color: 'white',
              boxShadow: isHovered ? `0 8px 24px ${project.glowColor}` : 'none',
              fontFamily: 'var(--font-body)',
            }}
          >
            View Live Site
            <ExternalLink size={14} />
          </motion.a>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const headerRef = useRef<HTMLDivElement>(null)
  const inView = useInView(headerRef, { once: true, margin: '-80px' })
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="projects"
      className="section-padding relative"
      aria-label="Featured projects"
    >
      {/* Background decoration */}
      <div
        className="absolute top-0 right-0 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(124,58,237,0.05) 0%, transparent 70%)',
          transform: 'translate(30%, -30%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          ref={headerRef}
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-16"
        >
          <p
            className="text-xs font-semibold tracking-[0.3em] uppercase text-[#7C3AED] mb-3"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Featured Work
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2
              className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#E0E0FF] leading-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Things I&apos;ve
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #C084FC 0%, #7C3AED 60%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                shipped.
              </span>
            </h2>
            <p
              className="text-sm text-[rgba(224,224,255,0.45)] max-w-xs"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Real apps, real users, real infrastructure.
            </p>
          </div>
        </motion.div>

        {/* Project cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, i) => (
            <TiltCard key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* More projects teaser */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-12 text-center"
        >
          <p
            className="text-sm text-[rgba(224,224,255,0.35)]"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            More projects on{' '}
            <a
              href="https://github.com/gurkamaldhiman" // TODO: update
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7C3AED] animated-underline hover:text-[#A855F7] transition-colors"
            >
              GitHub
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
