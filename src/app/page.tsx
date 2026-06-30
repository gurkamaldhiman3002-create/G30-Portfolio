'use client'

import { useState, useCallback } from 'react'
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

export default function Home() {
  const [loaded, setLoaded] = useState(false)

  const handleLoadComplete = useCallback(() => {
    setLoaded(true)
  }, [])

  return (
    <>
      {/* Loading screen — mounts immediately, fades out when done */}
      <LoadingScreen onComplete={handleLoadComplete} />

      {/* Custom cursor (desktop only) */}
      <CursorGlow />

      {/* Main site — fade in after loading */}
      <div
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.6s ease',
        }}
      >
        {/* Sticky glass navbar */}
        <Navbar />

        <main id="main-content">
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Experience />
          <Contact />
        </main>
      </div>
    </>
  )
}
