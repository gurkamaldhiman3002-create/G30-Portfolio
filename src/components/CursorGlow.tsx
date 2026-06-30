'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [trailPos, setTrailPos] = useState({ x: -100, y: -100 })
  const [isPointer, setIsPointer] = useState(false)
  const [isHidden, setIsHidden] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const posRef = useRef({ x: -100, y: -100 })
  const rafRef = useRef<number>(0)

  useEffect(() => {
    // Don't show custom cursor on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return

    const handleMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY }
      setPos({ x: e.clientX, y: e.clientY })
      setIsHidden(false)

      const el = e.target as HTMLElement
      const isClickable =
        el.tagName === 'BUTTON' ||
        el.tagName === 'A' ||
        el.closest('button') ||
        el.closest('a') ||
        window.getComputedStyle(el).cursor === 'pointer'
      setIsPointer(!!isClickable)
    }

    const handleLeave = () => setIsHidden(true)
    const handleEnter = () => setIsHidden(false)

    // Smooth trail via RAF
    const animateTrail = () => {
      setTrailPos((prev) => ({
        x: prev.x + (posRef.current.x - prev.x) * 0.12,
        y: prev.y + (posRef.current.y - prev.y) * 0.12,
      }))
      rafRef.current = requestAnimationFrame(animateTrail)
    }
    rafRef.current = requestAnimationFrame(animateTrail)

    document.addEventListener('mousemove', handleMove)
    document.addEventListener('mouseleave', handleLeave)
    document.addEventListener('mouseenter', handleEnter)

    return () => {
      document.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
      document.removeEventListener('mouseenter', handleEnter)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  if (shouldReduceMotion) return null

  return (
    <>
      {/* Outer glow ring (follows with lag) */}
      <div
        className="fixed pointer-events-none z-[9998]"
        style={{
          left: trailPos.x,
          top: trailPos.y,
          width: isPointer ? 48 : 40,
          height: isPointer ? 48 : 40,
          transform: 'translate(-50%, -50%)',
          borderRadius: '50%',
          border: `1.5px solid rgba(124, 58, 237, ${isPointer ? 0.7 : 0.45})`,
          boxShadow: isPointer
            ? '0 0 15px rgba(124, 58, 237, 0.4), 0 0 30px rgba(192, 132, 252, 0.15)'
            : '0 0 10px rgba(124, 58, 237, 0.2)',
          opacity: isHidden ? 0 : 1,
          transition: 'width 0.2s ease, height 0.2s ease, opacity 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease',
          willChange: 'left, top',
        }}
        aria-hidden="true"
      />

      {/* Inner dot (immediate follow) */}
      <div
        className="fixed pointer-events-none z-[9998]"
        style={{
          left: pos.x,
          top: pos.y,
          width: isPointer ? 6 : 8,
          height: isPointer ? 6 : 8,
          transform: 'translate(-50%, -50%)',
          borderRadius: '50%',
          background: isPointer ? '#A855F7' : '#C084FC',
          boxShadow: isPointer
            ? '0 0 10px rgba(168, 85, 247, 0.8)'
            : '0 0 8px rgba(192, 132, 252, 0.6)',
          opacity: isHidden ? 0 : 1,
          transition: 'width 0.15s ease, height 0.15s ease, opacity 0.2s ease, background 0.2s ease',
          willChange: 'left, top',
        }}
        aria-hidden="true"
      />

      {/* Large ambient glow that follows slowly */}
      <div
        className="fixed pointer-events-none z-[9997]"
        style={{
          left: trailPos.x,
          top: trailPos.y,
          width: 300,
          height: 300,
          transform: 'translate(-50%, -50%)',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(124,58,237,0.04) 0%, transparent 70%)',
          opacity: isHidden ? 0 : 1,
          transition: 'opacity 0.3s ease',
          willChange: 'left, top',
        }}
        aria-hidden="true"
      />
    </>
  )
}
