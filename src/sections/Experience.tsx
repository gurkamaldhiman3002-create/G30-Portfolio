'use client'

import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

interface ExperienceItem {
  title: string
  company: string
  period: string
  location: string
  type: string
  bullets: string[]
}

const experiences: ExperienceItem[] = [
  {
    title: 'QA Technician',
    company: 'TD Synnex',
    period: '2023 — 2024',
    location: 'Groveport, OH',
    type: 'Full-time',
    bullets: [
      'Executed hardware quality assurance workflows for thousands of enterprise-grade devices per week, maintaining defect catch rate above 98%.',
      'Documented failure patterns and escalated systemic issues, leading to process improvements that reduced rework by 15%.',
      'Operated and maintained diagnostic equipment for CPUs, GPUs, storage arrays, and networking hardware.',
    ],
  },
  {
    title: 'IT Operations Intern',
    company: 'OhioHealth',
    period: '2022 — 2023',
    location: 'Columbus, OH',
    type: 'Internship',
    bullets: [
      'Supported IT operations across hospital facilities — imaging, configuring, and deploying workstations and clinical devices.',
      'Troubleshot network and software issues in time-sensitive clinical environments, minimizing downtime for healthcare staff.',
      'Collaborated with senior engineers on asset lifecycle management and inventory tracking for 1,000+ devices.',
    ],
  },
  {
    title: 'Hardware Asset Management',
    company: 'Park Place Technologies',
    period: '2021 — 2022',
    location: 'Cleveland, OH',
    type: 'Contract',
    bullets: [
      'Managed third-party hardware maintenance contracts and asset tracking for data center clients.',
      'Audited physical inventory against CMDB records, identifying discrepancies and updating asset states.',
      'Supported field engineers with parts logistics and RMA processing.',
    ],
  },
]

function TimelineItem({
  experience,
  index,
  isLast,
}: {
  experience: ExperienceItem
  index: number
  isLast: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      ref={ref}
      initial={shouldReduceMotion ? {} : { opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{
        delay: index * 0.15,
        duration: 0.7,
        ease: 'easeOut',
      }}
      className="relative flex gap-6 md:gap-8"
    >
      {/* Timeline track */}
      <div className="flex flex-col items-center">
        {/* Dot */}
        <motion.div
          initial={shouldReduceMotion ? {} : { scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ delay: index * 0.15 + 0.2, type: 'spring', stiffness: 300 }}
          className="w-4 h-4 rounded-full flex-shrink-0 mt-1 relative z-10"
          style={{
            background: 'linear-gradient(135deg, #7C3AED, #C084FC)',
            boxShadow: '0 0 12px rgba(124, 58, 237, 0.5)',
          }}
        >
          <div
            className="absolute inset-0 rounded-full animate-ping"
            style={{ background: 'rgba(124, 58, 237, 0.3)', animationDuration: '3s' }}
          />
        </motion.div>

        {/* Line */}
        {!isLast && (
          <div
            className="w-px flex-1 mt-2"
            style={{
              background: 'linear-gradient(to bottom, rgba(124,58,237,0.4), rgba(124,58,237,0.05))',
              minHeight: '40px',
            }}
          />
        )}
      </div>

      {/* Content card */}
      <div className="flex-1 pb-12">
        <div
          className="p-6 md:p-7 rounded-2xl transition-all duration-300 group"
          style={{
            background: 'rgba(8, 4, 14, 0.6)',
            border: '1px solid rgba(124, 58, 237, 0.1)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'rgba(124,58,237,0.3)'
            e.currentTarget.style.boxShadow = '0 8px 30px rgba(124,58,237,0.08)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(124,58,237,0.1)'
            e.currentTarget.style.boxShadow = 'none'
          }}
        >
          {/* Header row */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
            <div>
              <h3
                className="text-lg font-bold text-[#E0E0FF]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {experience.title}
              </h3>
              <p
                className="text-sm font-semibold text-[#7C3AED]"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {experience.company}
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-1.5">
              <span
                className="text-xs px-3 py-1 rounded-full font-medium self-start sm:self-auto"
                style={{
                  background: 'rgba(124, 58, 237, 0.15)',
                  border: '1px solid rgba(124,58,237,0.3)',
                  color: '#C084FC',
                  fontFamily: 'var(--font-body)',
                }}
              >
                {experience.type}
              </span>
              <div className="flex items-center gap-2 text-xs text-[rgba(224,224,255,0.4)]"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                <span>{experience.period}</span>
                <span>·</span>
                <span>{experience.location}</span>
              </div>
            </div>
          </div>

          {/* Bullets */}
          <ul className="space-y-2.5">
            {experience.bullets.map((bullet, i) => (
              <li
                key={i}
                className="flex gap-3 text-sm text-[rgba(224,224,255,0.55)] leading-relaxed"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                <span
                  className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: '#7C3AED' }}
                  aria-hidden="true"
                />
                {bullet}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  const headerRef = useRef<HTMLDivElement>(null)
  const inView = useInView(headerRef, { once: true, margin: '-80px' })
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="experience"
      className="section-padding relative"
      aria-label="Work experience"
    >
      {/* Background glow */}
      <div
        className="absolute top-1/3 right-0 w-72 h-72 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(124,58,237,0.04) 0%, transparent 70%)',
          transform: 'translateX(30%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto">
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
            Career
          </p>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#E0E0FF] leading-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Where I&apos;ve
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #C084FC 0%, #7C3AED 60%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              worked.
            </span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div>
          {experiences.map((exp, i) => (
            <TimelineItem
              key={exp.company + exp.period}
              experience={exp}
              index={i}
              isLast={i === experiences.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
