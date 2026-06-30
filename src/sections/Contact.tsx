'use client'

import { useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { Mail, ArrowRight, Copy, Check } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '@/components/icons'

const EMAIL = 'gurkamaldhiman3002@gmail.com'
const GITHUB = 'https://github.com/gurkamaldhiman' // TODO: update
const LINKEDIN = 'https://linkedin.com/in/gurkamaldhiman' // TODO: update

const socialLinks = [
  {
    name: 'GitHub',
    href: GITHUB,
    icon: <GitHubIcon size={22} />,
    label: 'View my code',
    color: '#7C3AED',
  },
  {
    name: 'LinkedIn',
    href: LINKEDIN,
    icon: <LinkedInIcon size={22} />,
    label: 'Connect professionally',
    color: '#0A66C2',
  },
  {
    name: 'Email',
    href: `mailto:${EMAIL}`,
    icon: <Mail size={22} />,
    label: EMAIL,
    color: '#A855F7',
  },
]

function SocialCard({
  link,
  index,
  inView,
}: {
  link: (typeof socialLinks)[0]
  index: number
  inView: boolean
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.a
      href={link.href}
      target={link.href.startsWith('mailto') ? undefined : '_blank'}
      rel={link.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
      aria-label={`${link.name} — ${link.label}`}
      initial={shouldReduceMotion ? {} : { opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.2 + index * 0.1, duration: 0.6, ease: 'easeOut' }}
      whileHover={shouldReduceMotion ? {} : { scale: 1.03, y: -4 }}
      whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
      className="flex items-center gap-4 p-5 rounded-2xl group transition-all duration-300"
      style={{
        background: 'rgba(8, 4, 14, 0.6)',
        border: '1px solid rgba(124,58,237,0.12)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = `${link.color}44`
        e.currentTarget.style.boxShadow = `0 8px 30px ${link.color}18`
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(124,58,237,0.12)'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300"
        style={{
          background: `${link.color}18`,
          border: `1px solid ${link.color}35`,
          color: link.color,
        }}
      >
        {link.icon}
      </div>
      <div className="flex-1 min-w-0">
        <p
          className="text-sm font-semibold text-[#E0E0FF]"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          {link.name}
        </p>
        <p
          className="text-xs text-[rgba(224,224,255,0.4)] truncate"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          {link.label}
        </p>
      </div>
      <ArrowRight
        size={16}
        className="text-[rgba(224,224,255,0.25)] group-hover:text-[rgba(224,224,255,0.6)] transition-all duration-300 flex-shrink-0 group-hover:translate-x-1"
        style={{ transform: 'translateX(0)' }}
      />
    </motion.a>
  )
}

function CopyEmailButton({ inView }: { inView: boolean }) {
  const [copied, setCopied] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback for environments without clipboard API
    }
  }

  return (
    <motion.button
      onClick={handleCopy}
      initial={shouldReduceMotion ? {} : { opacity: 0, y: 10 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.4, duration: 0.5 }}
      whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
      whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
      className="inline-flex items-center gap-2 text-sm text-[rgba(224,224,255,0.45)] hover:text-[#C084FC] transition-colors duration-200 group"
      style={{ fontFamily: 'var(--font-body)' }}
      aria-label={copied ? 'Email copied!' : 'Copy email address'}
    >
      <span className="font-mono text-xs tracking-wide">{EMAIL}</span>
      <span className="transition-all duration-200">
        {copied ? (
          <Check size={14} className="text-green-400" />
        ) : (
          <Copy size={14} />
        )}
      </span>
      {copied && (
        <motion.span
          initial={{ opacity: 0, x: 5 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0 }}
          className="text-xs text-green-400"
        >
          Copied!
        </motion.span>
      )}
    </motion.button>
  )
}

export default function Contact() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="contact"
      ref={ref}
      className="section-padding relative"
      aria-label="Contact"
    >
      {/* Background decoration */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(124,58,237,0.3), transparent)',
        }}
        aria-hidden="true"
      />

      <div
        className="absolute bottom-1/2 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(124,58,237,0.05) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-16 text-center"
        >
          <p
            className="text-xs font-semibold tracking-[0.3em] uppercase text-[#7C3AED] mb-3"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Let&apos;s Talk
          </p>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#E0E0FF] leading-tight mb-6"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Ready to build{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #C084FC 0%, #7C3AED 60%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              something?
            </span>
          </h2>
          <p
            className="text-base md:text-lg text-[rgba(224,224,255,0.5)] max-w-lg mx-auto leading-relaxed"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            I&apos;m currently open to new opportunities — full-time roles, freelance
            projects, or just a good technical conversation. Drop me a line.
          </p>
        </motion.div>

        {/* Main CTA */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.1, duration: 0.7, ease: 'easeOut' }}
          className="flex flex-col items-center mb-12"
        >
          <motion.a
            href={`mailto:${EMAIL}`}
            whileHover={shouldReduceMotion ? {} : { scale: 1.04 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
            className="relative inline-flex items-center gap-3 px-10 py-5 rounded-2xl font-bold text-lg text-white overflow-hidden group mb-4"
            style={{
              background: 'linear-gradient(135deg, #7C3AED, #4C1D95)',
              boxShadow:
                '0 0 30px rgba(124, 58, 237, 0.4), 0 8px 40px rgba(0,0,0,0.5)',
              fontFamily: 'var(--font-heading)',
            }}
          >
            {/* Shimmer effect */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background:
                  'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.08) 50%, transparent 60%)',
                backgroundSize: '200% 100%',
              }}
            />
            <Mail size={20} className="relative z-10" />
            <span className="relative z-10">Send Me an Email</span>
            <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform duration-200" />
          </motion.a>

          <CopyEmailButton inView={inView} />
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, scaleX: 0 }}
          animate={inView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex items-center gap-4 mb-10 max-w-sm mx-auto"
        >
          <div className="flex-1 h-px bg-[rgba(124,58,237,0.15)]" />
          <span
            className="text-xs text-[rgba(224,224,255,0.25)] tracking-widest uppercase"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            or find me on
          </span>
          <div className="flex-1 h-px bg-[rgba(124,58,237,0.15)]" />
        </motion.div>

        {/* Social links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
          {socialLinks.map((link, i) => (
            <SocialCard key={link.name} link={link} index={i} inView={inView} />
          ))}
        </div>

        {/* Footer */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-20 pt-8 text-center border-t border-[rgba(124,58,237,0.08)]"
        >
          <p
            className="text-xs text-[rgba(224,224,255,0.2)] tracking-wide"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Built with Next.js, Three.js & Framer Motion · {new Date().getFullYear()} Gurkamal Dhiman
          </p>
        </motion.div>
      </div>
    </section>
  )
}
