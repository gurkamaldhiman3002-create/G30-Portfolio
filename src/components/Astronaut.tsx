'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * Minimal stylised astronaut SVG — silver suit, purple visor, ~60×95 viewBox.
 */
function AstronautSVG({ size = 72 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={Math.round(size * 1.4)}
      viewBox="0 0 60 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Helmet */}
      <ellipse cx="30" cy="20" rx="14" ry="15" fill="#C5C8D8" />
      {/* Visor */}
      <ellipse cx="30" cy="21" rx="9" ry="8" fill="#6D28D9" opacity="0.85" />
      <ellipse cx="27" cy="18" rx="3" ry="2.5" fill="white" opacity="0.3" />
      {/* Helmet ring */}
      <ellipse cx="30" cy="33" rx="13" ry="4" fill="#B0B4C8" />
      {/* Body */}
      <rect x="17" y="33" width="26" height="28" rx="8" fill="#D1D5E8" />
      {/* Chest panel */}
      <rect x="22" y="38" width="16" height="10" rx="3" fill="#A855F7" opacity="0.6" />
      <circle cx="30" cy="43" r="2" fill="#E0E0FF" opacity="0.8" />
      {/* Left arm */}
      <rect x="5" y="35" width="11" height="20" rx="5" fill="#C5C8D8" transform="rotate(-8 10 45)" />
      <circle cx="8" cy="55" r="4.5" fill="#B0B4C8" />
      {/* Right arm */}
      <rect x="44" y="35" width="11" height="20" rx="5" fill="#C5C8D8" transform="rotate(8 50 45)" />
      <circle cx="52" cy="55" r="4.5" fill="#B0B4C8" />
      {/* Left leg */}
      <rect x="19" y="59" width="10" height="18" rx="5" fill="#C5C8D8" transform="rotate(-4 24 68)" />
      <rect x="17" y="74" width="12" height="6" rx="3" fill="#9CA3C8" />
      {/* Right leg */}
      <rect x="31" y="59" width="10" height="18" rx="5" fill="#C5C8D8" transform="rotate(4 36 68)" />
      <rect x="31" y="74" width="12" height="6" rx="3" fill="#9CA3C8" />
      {/* Tether */}
      <path d="M52 50 Q58 42 58 32 Q58 22 52 18" stroke="#A855F7" strokeWidth="1.5" fill="none" opacity="0.6" strokeDasharray="3 3" />
    </svg>
  )
}

interface AstronautInstance {
  /** Scroll progress (0–1) at which this astronaut starts to appear */
  start: number
  /** Scroll progress at which it's fully faded in */
  peakIn: number
  /** Scroll progress at which it starts to fade out */
  peakOut: number
  /** Scroll progress at which it's fully gone */
  end: number
  /** Horizontal starting position (0–100 = left side or right side) */
  fromX: number
  /** Horizontal ending position */
  toX: number
  /** Vertical position from top (vh) */
  topVh: number
  /** Initial rotation in degrees */
  rotateStart: number
  /** Final rotation in degrees */
  rotateEnd: number
  size: number
}

const INSTANCES: AstronautInstance[] = [
  {
    // Drifts past from left to right at bottom of Hero
    start: 0.08,
    peakIn: 0.12,
    peakOut: 0.17,
    end: 0.22,
    fromX: -8,
    toX: 110,
    topVh: 72,
    rotateStart: 10,
    rotateEnd: -15,
    size: 64,
  },
  {
    // Tumbles diagonally near Projects section
    start: 0.42,
    peakIn: 0.46,
    peakOut: 0.53,
    end: 0.58,
    fromX: 108,
    toX: -10,
    topVh: 45,
    rotateStart: 0,
    rotateEnd: 45,
    size: 56,
  },
  {
    // Floats upward near Contact section
    start: 0.82,
    peakIn: 0.86,
    peakOut: 0.93,
    end: 0.97,
    fromX: 20,
    toX: 78,
    topVh: 62,
    rotateStart: -20,
    rotateEnd: 20,
    size: 68,
  },
]

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v))
}

function getOpacity(scroll: number, inst: AstronautInstance): number {
  if (scroll < inst.start || scroll > inst.end) return 0
  if (scroll < inst.peakIn) return (scroll - inst.start) / (inst.peakIn - inst.start)
  if (scroll < inst.peakOut) return 1
  return 1 - (scroll - inst.peakOut) / (inst.end - inst.peakOut)
}

function getProgress(scroll: number, inst: AstronautInstance): number {
  return clamp((scroll - inst.start) / (inst.end - inst.start), 0, 1)
}

export default function Astronaut() {
  const shouldReduceMotion = useReducedMotion()
  const scrollRef = useRef(0)
  const rafRef = useRef<number | null>(null)
  const containerRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (shouldReduceMotion) return

    const onScroll = () => {
      const maxScroll = document.body.scrollHeight - window.innerHeight
      scrollRef.current = maxScroll > 0 ? window.scrollY / maxScroll : 0
    }

    const tick = () => {
      const scroll = scrollRef.current
      INSTANCES.forEach((inst, i) => {
        const el = containerRefs.current[i]
        if (!el) return

        const op = getOpacity(scroll, inst)
        const progress = getProgress(scroll, inst)
        const x = lerp(inst.fromX, inst.toX, progress)
        const rotate = lerp(inst.rotateStart, inst.rotateEnd, progress)

        el.style.opacity = String(op)
        el.style.left = `${x}vw`
        el.style.transform = `rotate(${rotate}deg)`
      })
      rafRef.current = requestAnimationFrame(tick)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    rafRef.current = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current)
    }
  }, [shouldReduceMotion])

  if (shouldReduceMotion) return null

  return (
    <>
      {INSTANCES.map((inst, i) => (
        <div
          key={i}
          ref={(el) => { containerRefs.current[i] = el }}
          style={{
            position: 'fixed',
            top: `${inst.topVh}vh`,
            left: `${inst.fromX}vw`,
            zIndex: 2,
            opacity: 0,
            pointerEvents: 'none',
            willChange: 'transform, opacity, left',
            filter: 'drop-shadow(0 0 12px rgba(168,85,247,0.35))',
            transition: 'none',
          }}
          aria-hidden="true"
        >
          <AstronautSVG size={inst.size} />
        </div>
      ))}
    </>
  )
}
