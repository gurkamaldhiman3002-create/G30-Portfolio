'use client'

import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { GraduationCap, Briefcase, Rocket, MapPin } from 'lucide-react'

const stats = [
  { value: '3+', label: 'Years in tech' },
  { value: '2', label: 'Production apps' },
  { value: '10+', label: 'Technologies' },
  { value: '100%', label: 'Remote ready' },
]

const highlights = [
  {
    icon: <GraduationCap size={20} />,
    title: 'Computer Science',
    body: 'B.S. in Computer Science — transitioned from hands-on IT & QA work into full-stack software engineering.',
  },
  {
    icon: <Briefcase size={20} />,
    title: 'Production Experience',
    body: 'Built and shipped real-world applications handling live users, payment flows, and medical scheduling.',
  },
  {
    icon: <Rocket size={20} />,
    title: 'Full-Stack Focus',
    body: 'Comfortable across the stack — React frontends to FastAPI backends, PostgreSQL schemas, and Docker deploys.',
  },
  {
    icon: <MapPin size={20} />,
    title: 'Based in Ohio, USA',
    body: 'Open to remote roles and hybrid opportunities across North America.',
  },
]

function StatCard({
  value,
  label,
  index,
}: {
  value: string
  label: string
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      ref={ref}
      initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6, ease: 'easeOut' }}
      className="glass-card rounded-2xl p-6 text-center"
    >
      <div
        className="text-4xl font-bold mb-1"
        style={{
          fontFamily: 'var(--font-heading)',
          background: 'linear-gradient(135deg, #C084FC, #7C3AED)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        {value}
      </div>
      <div
        className="text-sm text-[rgba(224,224,255,0.5)] tracking-wide"
        style={{ fontFamily: 'var(--font-body)' }}
      >
        {label}
      </div>
    </motion.div>
  )
}

export default function About() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="about"
      ref={ref}
      className="section-padding relative"
      aria-label="About me"
    >
      {/* Subtle background glow */}
      <div
        className="absolute top-1/2 left-1/4 w-96 h-96 rounded-full -translate-y-1/2 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-16"
        >
          <p
            className="text-xs font-semibold tracking-[0.3em] uppercase text-[#7C3AED] mb-3"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            About Me
          </p>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#E0E0FF] leading-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            The person behind
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #C084FC 0%, #7C3AED 60%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              the code.
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Bio text */}
          <div className="space-y-6">
            {[
              "I'm a software engineer who came up through IT and QA before making the full jump into building. That background gives me an edge — I think about systems end-to-end, from user experience to infrastructure, and I care deeply about reliability and correctness.",
              "I've shipped two production applications: RigCheck QA, a full-stack hardware operations platform I architected from scratch with Next.js, FastAPI, and PostgreSQL; and Pearl Dental Clinic, a live patient-facing website with real-time booking, AI-assisted chat, and email notifications via Supabase and OpenAI.",
              "I thrive in early-stage environments where I can own the full stack, move fast, and make real decisions — not just complete tickets. Right now I'm looking for a role where I can keep building things that matter.",
            ].map((paragraph, i) => (
              <motion.p
                key={i}
                initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: 0.1 + i * 0.12,
                  duration: 0.7,
                  ease: 'easeOut',
                }}
                className="text-base md:text-lg leading-relaxed text-[rgba(224,224,255,0.65)]"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {paragraph}
              </motion.p>
            ))}

            {/* Education badge */}
            <motion.div
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex items-center gap-4 pt-4"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: 'rgba(124, 58, 237, 0.15)',
                  border: '1px solid rgba(124, 58, 237, 0.3)',
                }}
              >
                <GraduationCap size={22} className="text-[#A855F7]" />
              </div>
              <div>
                <p
                  className="text-sm font-semibold text-[#E0E0FF]"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  B.S. Computer Science
                </p>
                <p
                  className="text-xs text-[rgba(224,224,255,0.45)]"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {/* TODO: Add your university name */}
                  University — Expected 2025
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right: Highlights grid + stats */}
          <div className="space-y-6">
            {/* Stat cards */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <StatCard key={stat.label} {...stat} index={i} />
              ))}
            </div>

            {/* Highlight items */}
            <div className="space-y-3 mt-4">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={shouldReduceMotion ? {} : { opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    delay: 0.3 + i * 0.08,
                    duration: 0.6,
                    ease: 'easeOut',
                  }}
                  className="flex gap-4 p-4 rounded-xl group"
                  style={{
                    background: 'rgba(10, 5, 16, 0.5)',
                    border: '1px solid rgba(124, 58, 237, 0.1)',
                    transition: 'border-color 0.3s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(124, 58, 237, 0.3)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(124, 58, 237, 0.1)'
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 text-[#A855F7] mt-0.5"
                    style={{
                      background: 'rgba(124, 58, 237, 0.12)',
                      border: '1px solid rgba(124, 58, 237, 0.2)',
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p
                      className="text-sm font-semibold text-[#E0E0FF] mb-0.5"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {item.title}
                    </p>
                    <p
                      className="text-xs text-[rgba(224,224,255,0.5)] leading-relaxed"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {item.body}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
