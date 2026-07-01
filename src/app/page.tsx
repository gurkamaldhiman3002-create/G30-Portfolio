'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import dynamic from 'next/dynamic'
import Hero from '@/sections/Hero'
import About from '@/sections/About'
import Projects from '@/sections/Projects'
import Skills from '@/sections/Skills'
import Experience from '@/sections/Experience'
import Contact from '@/sections/Contact'

const Navbar = dynamic(() => import('@/components/Navbar'), { ssr: false })
const LoadingScreen = dynamic(() => import('@/components/LoadingScreen'), { ssr: false })
const CursorGlow = dynamic(() => import('@/components/CursorGlow'), { ssr: false })
const SpaceBackground = dynamic(() => import('@/components/three/SpaceBackground'), { ssr: false })
const Astronaut = dynamic(() => import('@/components/Astronaut'), { ssr: false })

export default function Home() {
  const [loaded, setLoaded] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const scrollProgressRef = useRef<number>(0)

  const handleLoadComplete = useCallback(() => {
    setLoaded(true)
  }, [])

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(
        window.innerWidth < 768 ||
          window.matchMedia('(pointer: coarse)').matches
      )
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)

    const handleScroll = () => {
      const maxScroll = document.body.scrollHeight - window.innerHeight
      scrollProgressRef.current = maxScroll > 0 ? window.scrollY / maxScroll : 0
    }
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('resize', checkMobile)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <>
      {/* Fixed full-page space canvas — behind all content */}
      <SpaceBackground scrollProgressRef={scrollProgressRef} isMobile={isMobile} />

      {/* Wandering astronaut — scroll-triggered, desktop only */}
      {!isMobile && <Astronaut />}

      {/* Loading screen — mounts immediately, fades out when done */}
      <LoadingScreen onComplete={handleLoadComplete} />

      {/* Custom cursor (desktop only) */}
      <CursorGlow />

      {/* Main site — fade in after loading, sits above the fixed canvas */}
      <div
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.6s ease',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Sticky glass navbar */}
        <Navbar />

        <main id="main-content">
          <Hero />
          {/* Dark semi-transparent wrapper keeps text legible over the space canvas */}
          <div style={{ background: 'rgba(5,2,8,0.84)' }}>
            <About />
            <Projects />
            <Skills />
            <Experience />
            <Contact />
          </div>
        </main>
      </div>
    </>
  )
}
