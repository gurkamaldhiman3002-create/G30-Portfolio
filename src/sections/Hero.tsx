'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Mail } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '@/components/icons'

const GalaxyScene = dynamic(() => import('@/components/three/GalaxyScene'), {
  ssr: false,
  loading: () => null,
})

const words = ['Software Engineer', 'Full-Stack Developer', 'Builder']

function AnimatedRole() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const current = words[currentIndex]

    if (!isDeleting && displayed.length < current.length) {
      timeoutRef.current = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length + 1))
      }, 80)
    } else if (!isDeleting && displayed.length === current.length) {
      timeoutRef.current = setTimeout(() => setIsDeleting(true), 2200)
    } else if (isDeleting && displayed.length > 0) {
      timeoutRef.current = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length - 1))
      }, 45)
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false)
      setCurrentIndex((prev) => (prev + 1) % words.length)
    }

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [displayed, isDeleting, currentIndex])

  return (
    <span className="inline-flex items-center">
      <span className="gradient-text">{displayed}</span>
      <span
        className="ml-0.5 inline-block w-0.5 h-8 md:h-10 bg-purple-300 animate-pulse"
        style={{ animationDuration: '1s' }}
      />
    </span>
  )
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
} as const

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
} as const

export default function Hero() {
  const [isMobile, setIsMobile] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Three.js Galaxy Background */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <GalaxyScene isMobile={isMobile} />
      </div>

      {/* Radial gradient overlay to darken edges */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 50%, transparent 0%, rgba(5,2,8,0.4) 60%, rgba(5,2,8,0.85) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Bottom fade to next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 z-[2]"
        style={{
          background: 'linear-gradient(to bottom, transparent, #050208)',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
        variants={shouldReduceMotion ? {} : containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Available badge */}
        <motion.div
          variants={shouldReduceMotion ? {} : itemVariants}
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full text-xs font-medium tracking-widest uppercase glass border border-[rgba(124,58,237,0.3)] text-[#C084FC]"
        >
          <span
            className="w-2 h-2 rounded-full bg-green-400"
            style={{ boxShadow: '0 0 8px rgba(74, 222, 128, 0.8)' }}
          />
          Open to opportunities
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={shouldReduceMotion ? {} : itemVariants}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-4 leading-[1.05] tracking-tight"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          <span className="block text-[#E0E0FF]">Gurkamal</span>
          <span
            className="block"
            style={{
              background: 'linear-gradient(135deg, #C084FC 0%, #7C3AED 40%, #A855F7 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Dhiman
          </span>
        </motion.h1>

        {/* Animated role */}
        <motion.div
          variants={shouldReduceMotion ? {} : itemVariants}
          className="text-2xl sm:text-3xl md:text-4xl font-medium mb-6 min-h-[2.5rem] md:min-h-[3rem]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          <AnimatedRole />
        </motion.div>

        {/* Tagline */}
        <motion.p
          variants={shouldReduceMotion ? {} : itemVariants}
          className="text-base md:text-lg text-[rgba(224,224,255,0.6)] max-w-xl mx-auto mb-10 leading-relaxed"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Bridging product thinking and engineering to build fast, scalable, and
          beautiful software. From database to deployment.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={shouldReduceMotion ? {} : itemVariants}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-14"
        >
          <motion.button
            onClick={scrollToProjects}
            whileHover={shouldReduceMotion ? {} : { scale: 1.04 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
            className="relative px-8 py-3.5 rounded-xl font-semibold text-sm tracking-wide overflow-hidden group"
            style={{
              background: 'linear-gradient(135deg, #7C3AED, #4C1D95)',
              boxShadow: '0 0 20px rgba(124, 58, 237, 0.4), 0 4px 24px rgba(0,0,0,0.4)',
              fontFamily: 'var(--font-body)',
            }}
          >
            <span className="relative z-10 text-white">View Projects</span>
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: 'linear-gradient(135deg, #A855F7, #7C3AED)',
              }}
            />
          </motion.button>

          <motion.button
            onClick={scrollToContact}
            whileHover={shouldReduceMotion ? {} : { scale: 1.04 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
            className="px-8 py-3.5 rounded-xl font-semibold text-sm tracking-wide border border-[rgba(124,58,237,0.4)] text-[#E0E0FF] hover:border-[rgba(168,85,247,0.6)] hover:bg-[rgba(124,58,237,0.1)] transition-all duration-300"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Get In Touch
          </motion.button>
        </motion.div>

        {/* Social links */}
        <motion.div
          variants={shouldReduceMotion ? {} : itemVariants}
          className="flex items-center justify-center gap-5"
        >
          {[
            {
              href: 'https://github.com/gurkamaldhiman', // TODO: update with real URL
              icon: <GitHubIcon size={20} />,
              label: 'GitHub',
            },
            {
              href: 'https://linkedin.com/in/gurkamaldhiman', // TODO: update with real URL
              icon: <LinkedInIcon size={20} />,
              label: 'LinkedIn',
            },
            {
              href: 'mailto:gurkamaldhiman3002@gmail.com',
              icon: <Mail size={20} />,
              label: 'Email',
            },
          ].map(({ href, icon, label }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
              aria-label={label}
              whileHover={shouldReduceMotion ? {} : { scale: 1.15, y: -2 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
              className="p-3 rounded-xl text-[rgba(224,224,255,0.5)] hover:text-[#C084FC] transition-all duration-300 glass border border-[rgba(124,58,237,0.15)] hover:border-[rgba(124,58,237,0.4)]"
              style={{
                boxShadow: '0 0 0px rgba(124, 58, 237, 0)',
              }}
              onMouseEnter={(e) => {
                ;(e.currentTarget as HTMLElement).style.boxShadow =
                  '0 0 15px rgba(124, 58, 237, 0.3)'
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLElement).style.boxShadow =
                  '0 0 0px rgba(124, 58, 237, 0)'
              }}
            >
              {icon}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[rgba(224,224,255,0.35)] text-xs tracking-widest uppercase"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        aria-hidden="true"
      >
        <span style={{ fontFamily: 'var(--font-body)' }}>Scroll</span>
        <motion.div
          animate={shouldReduceMotion ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  )
}
