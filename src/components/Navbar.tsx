'use client'

import { useState, useEffect } from 'react'
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

function useActiveSection() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => item.href.slice(1))
    const observers = new Map<string, IntersectionObserver>()

    sections.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id)
        },
        { threshold: 0.3, rootMargin: '-10% 0px -60% 0px' }
      )
      obs.observe(el)
      observers.set(id, obs)
    })

    return () => {
      observers.forEach((obs) => obs.disconnect())
    }
  }, [])

  return active
}

function NavLink({
  label,
  href,
  isActive,
  onClick,
}: {
  label: string
  href: string
  isActive: boolean
  onClick?: () => void
}) {
  const shouldReduceMotion = useReducedMotion()

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    const id = href.slice(1)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    onClick?.()
  }

  return (
    <a
      href={href}
      onClick={handleClick}
      className={`relative text-sm font-medium tracking-wide transition-colors duration-200 py-1 ${
        isActive ? 'text-[#C084FC]' : 'text-[rgba(224,224,255,0.6)] hover:text-[#E0E0FF]'
      }`}
      style={{ fontFamily: 'var(--font-body)' }}
      aria-current={isActive ? 'page' : undefined}
    >
      {label}
      {isActive && (
        <motion.span
          layoutId={shouldReduceMotion ? undefined : 'nav-indicator'}
          className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full"
          style={{
            background: 'linear-gradient(90deg, #7C3AED, #C084FC)',
            boxShadow: '0 0 8px rgba(192, 132, 252, 0.6)',
          }}
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        />
      )}
    </a>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const active = useActiveSection()
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { delay: 0.5, duration: 0.6, ease: 'easeOut' }
        }
        className="fixed top-0 left-0 right-0 z-50 flex justify-center"
      >
        <nav
          className={`mt-4 mx-4 flex items-center justify-between px-6 py-3 rounded-2xl transition-all duration-500 ${
            scrolled
              ? 'glass border border-[rgba(124,58,237,0.25)] shadow-[0_8px_32px_rgba(0,0,0,0.4)]'
              : 'bg-transparent border border-transparent'
          }`}
          style={{ maxWidth: '900px', width: '100%' }}
          role="navigation"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="flex items-center gap-2 group"
            aria-label="Gurkamal Dhiman - Go to top"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold text-white transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(124,58,237,0.5)]"
              style={{
                background: 'linear-gradient(135deg, #7C3AED, #4C1D95)',
                fontFamily: 'var(--font-heading)',
              }}
            >
              GD
            </div>
            <span
              className="text-sm font-semibold text-[rgba(224,224,255,0.8)] hidden sm:block tracking-wide"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Gurkamal
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7" role="list">
            {NAV_ITEMS.map((item) => (
              <div key={item.href} role="listitem">
                <NavLink
                  label={item.label}
                  href={item.href}
                  isActive={active === item.href.slice(1)}
                />
              </div>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center">
            <motion.a
              href="mailto:gurkamaldhiman3002@gmail.com"
              whileHover={shouldReduceMotion ? {} : { scale: 1.04 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
              className="px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, #7C3AED, #4C1D95)',
                boxShadow: '0 0 15px rgba(124, 58, 237, 0.3)',
                fontFamily: 'var(--font-body)',
              }}
            >
              Hire Me
            </motion.a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-[rgba(224,224,255,0.7)] hover:text-[#E0E0FF] hover:bg-[rgba(124,58,237,0.1)] transition-colors"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 md:hidden"
            style={{ background: 'rgba(5, 2, 8, 0.97)' }}
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={shouldReduceMotion ? {} : { opacity: 0, y: -20 }}
              animate={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? {} : { opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="flex flex-col items-center justify-center h-full gap-8"
              onClick={(e) => e.stopPropagation()}
            >
              {NAV_ITEMS.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
                  animate={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault()
                      const id = item.href.slice(1)
                      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
                      setMobileOpen(false)
                    }}
                    className={`text-3xl font-bold tracking-wide transition-colors duration-200 ${
                      active === item.href.slice(1)
                        ? 'gradient-text'
                        : 'text-[rgba(224,224,255,0.7)]'
                    }`}
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {item.label}
                  </a>
                </motion.div>
              ))}
              <motion.a
                href="mailto:gurkamaldhiman3002@gmail.com"
                className="mt-4 px-8 py-3 rounded-xl text-white font-semibold text-lg"
                style={{
                  background: 'linear-gradient(135deg, #7C3AED, #4C1D95)',
                  fontFamily: 'var(--font-body)',
                }}
                initial={shouldReduceMotion ? {} : { opacity: 0 }}
                animate={shouldReduceMotion ? {} : { opacity: 1 }}
                transition={{ delay: 0.35 }}
                onClick={() => setMobileOpen(false)}
              >
                Hire Me
              </motion.a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
