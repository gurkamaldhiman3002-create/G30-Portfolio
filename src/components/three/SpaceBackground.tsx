'use client'

import { useRef, useEffect, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

// ─── helpers ────────────────────────────────────────────────────────────────

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v))
}

/**
 * Returns how opaque a planet should be given the current scroll (0-1).
 * Each planet "peaks" at a center scroll position and fades across a half-width.
 */
function planetOpacity(scroll: number, center: number, half: number): number {
  return clamp(1 - Math.abs(scroll - center) / half, 0, 1)
}

// ─── Star field ─────────────────────────────────────────────────────────────

function StarField({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null)
  const mouseRef = useRef({ x: 0, y: 0 })

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const r = Math.random() * 90 + 12
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i3 + 2] = r * Math.cos(phi)
      const c = Math.random()
      if (c < 0.5) {
        colors[i3] = 0.85 + Math.random() * 0.15
        colors[i3 + 1] = 0.85 + Math.random() * 0.15
        colors[i3 + 2] = 1.0
      } else if (c < 0.8) {
        colors[i3] = 0.65 + Math.random() * 0.2
        colors[i3 + 1] = 0.3 + Math.random() * 0.2
        colors[i3 + 2] = 0.9 + Math.random() * 0.1
      } else {
        colors[i3] = colors[i3 + 1] = colors[i3 + 2] = 1.0
      }
    }
    return { positions, colors }
  }, [count])

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 0.25
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 0.25
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime
    ref.current.rotation.y = t * 0.018 + mouseRef.current.x * 0.4
    ref.current.rotation.x = t * 0.007 + mouseRef.current.y * 0.4
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.11} vertexColors transparent opacity={0.82} sizeAttenuation depthWrite={false} />
    </points>
  )
}

// ─── Planet 0 — Nebula (Hero) ───────────────────────────────────────────────

function Planet0Nebula({
  scrollRef,
}: {
  scrollRef: React.RefObject<number>
}) {
  const groupRef = useRef<THREE.Group>(null)
  const mat0 = useRef<THREE.MeshBasicMaterial>(null)
  const mat1 = useRef<THREE.MeshBasicMaterial>(null)
  const nebulaRef = useRef<THREE.Points>(null)
  const nebulaMat = useRef<THREE.PointsMaterial>(null)

  const nebulaGeo = useMemo(() => {
    const count = 400
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const angle = Math.random() * Math.PI * 2
      const r = Math.random() * 6 + 1.5
      pos[i3] = Math.cos(angle) * r + (Math.random() - 0.5) * 3
      pos[i3 + 1] = (Math.random() - 0.5) * 4
      pos[i3 + 2] = Math.sin(angle) * r + (Math.random() - 0.5) * 3
      col[i3] = 0.5 + Math.random() * 0.3
      col[i3 + 1] = 0.15 + Math.random() * 0.2
      col[i3 + 2] = 0.8 + Math.random() * 0.2
    }
    return { pos, col }
  }, [])

  useFrame((state, delta) => {
    if (!groupRef.current) return
    const scroll = scrollRef.current ?? 0
    const op = planetOpacity(scroll, 0, 0.28)

    groupRef.current.rotation.y += delta * 0.22
    groupRef.current.rotation.x += delta * 0.1

    if (mat0.current) mat0.current.opacity = op * 0.36
    if (mat1.current) mat1.current.opacity = op * 0.2
    if (nebulaMat.current) {
      nebulaMat.current.opacity = op * 0.42
      if (nebulaRef.current) nebulaRef.current.rotation.y = state.clock.elapsedTime * 0.04
    }
  })

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <mesh>
        <icosahedronGeometry args={[2.4, 2]} />
        <meshBasicMaterial ref={mat0} color="#7C3AED" wireframe transparent opacity={0.36} depthWrite={false} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshBasicMaterial ref={mat1} color="#C084FC" wireframe transparent opacity={0.2} depthWrite={false} />
      </mesh>
      <points ref={nebulaRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nebulaGeo.pos, 3]} />
          <bufferAttribute attach="attributes-color" args={[nebulaGeo.col, 3]} />
        </bufferGeometry>
        <pointsMaterial ref={nebulaMat} size={0.45} vertexColors transparent opacity={0.42} sizeAttenuation depthWrite={false} />
      </points>
      <pointLight color="#7C3AED" intensity={3} distance={8} />
      <ambientLight color="#2d0a5c" intensity={0.5} />
    </group>
  )
}

// ─── Planet 1 — Ringed (Projects) ───────────────────────────────────────────

function Planet1Ringed({
  scrollRef,
}: {
  scrollRef: React.RefObject<number>
}) {
  const groupRef = useRef<THREE.Group>(null)
  const bodyMat = useRef<THREE.MeshBasicMaterial>(null)
  const ring1Mat = useRef<THREE.MeshBasicMaterial>(null)
  const ring2Mat = useRef<THREE.MeshBasicMaterial>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (!groupRef.current) return
    const scroll = scrollRef.current ?? 0
    const op = planetOpacity(scroll, 0.35, 0.22)

    groupRef.current.rotation.y += delta * 0.15

    if (bodyMat.current) bodyMat.current.opacity = op * 0.28
    if (ring1Mat.current) ring1Mat.current.opacity = op * 0.45
    if (ring2Mat.current) ring2Mat.current.opacity = op * 0.25

    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.08
    if (ring2Ref.current) ring2Ref.current.rotation.z -= delta * 0.05
  })

  return (
    <group ref={groupRef} position={[1.2, 0.4, -1]}>
      {/* Planet body */}
      <mesh>
        <icosahedronGeometry args={[2.0, 2]} />
        <meshBasicMaterial ref={bodyMat} color="#4C1D95" wireframe transparent opacity={0.28} depthWrite={false} />
      </mesh>
      {/* Outer ring */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2.5, 0.3, 0]}>
        <torusGeometry args={[3.6, 0.06, 3, 60]} />
        <meshBasicMaterial ref={ring1Mat} color="#A855F7" transparent opacity={0.45} depthWrite={false} />
      </mesh>
      {/* Inner ring */}
      <mesh ref={ring2Ref} rotation={[Math.PI / 2.3, -0.2, 0]}>
        <torusGeometry args={[2.7, 0.04, 3, 48]} />
        <meshBasicMaterial ref={ring2Mat} color="#7C3AED" transparent opacity={0.25} depthWrite={false} />
      </mesh>
      <pointLight color="#6D28D9" intensity={2.5} distance={10} />
    </group>
  )
}

// ─── Planet 2 — Moon (Skills / Experience) ──────────────────────────────────

function Planet2Moon({
  scrollRef,
}: {
  scrollRef: React.RefObject<number>
}) {
  const groupRef = useRef<THREE.Group>(null)
  const bodyMat = useRef<THREE.MeshBasicMaterial>(null)
  const craterMat = useRef<THREE.MeshBasicMaterial>(null)

  useFrame((_, delta) => {
    if (!groupRef.current) return
    const scroll = scrollRef.current ?? 0
    const op = planetOpacity(scroll, 0.62, 0.2)

    groupRef.current.rotation.y += delta * 0.1
    groupRef.current.rotation.x += delta * 0.04

    if (bodyMat.current) bodyMat.current.opacity = op * 0.32
    if (craterMat.current) craterMat.current.opacity = op * 0.18
  })

  return (
    <group ref={groupRef} position={[-1.0, -0.3, -0.5]}>
      {/* Main moon body — faceted silver-purple */}
      <mesh>
        <icosahedronGeometry args={[2.2, 3]} />
        <meshBasicMaterial
          ref={bodyMat}
          color="#9080C0"
          wireframe
          transparent
          opacity={0.32}
          depthWrite={false}
        />
      </mesh>
      {/* Inner crater layer */}
      <mesh>
        <icosahedronGeometry args={[1.5, 2]} />
        <meshBasicMaterial
          ref={craterMat}
          color="#C084FC"
          wireframe
          transparent
          opacity={0.18}
          depthWrite={false}
        />
      </mesh>
      <pointLight color="#8060A0" intensity={2} distance={9} />
    </group>
  )
}

// ─── Planet 3 — Contact Glow ─────────────────────────────────────────────────

function Planet3ContactGlow({
  scrollRef,
}: {
  scrollRef: React.RefObject<number>
}) {
  const groupRef = useRef<THREE.Group>(null)
  const coremat = useRef<THREE.MeshBasicMaterial>(null)
  const outerMat = useRef<THREE.MeshBasicMaterial>(null)
  const ringMat = useRef<THREE.MeshBasicMaterial>(null)
  const particlesRef = useRef<THREE.Points>(null)
  const particlesMat = useRef<THREE.PointsMaterial>(null)

  const particleGeo = useMemo(() => {
    const count = 200
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const phi = Math.random() * Math.PI * 2
      const theta = Math.acos(2 * Math.random() - 1)
      const r = 2.5 + Math.random() * 2
      pos[i3] = r * Math.sin(theta) * Math.cos(phi)
      pos[i3 + 1] = r * Math.sin(theta) * Math.sin(phi)
      pos[i3 + 2] = r * Math.cos(theta)
    }
    return pos
  }, [])

  useFrame((state, delta) => {
    if (!groupRef.current) return
    const scroll = scrollRef.current ?? 0
    const op = planetOpacity(scroll, 0.88, 0.2)

    groupRef.current.rotation.y += delta * 0.12
    if (particlesRef.current) particlesRef.current.rotation.y = state.clock.elapsedTime * 0.06

    // Breathing pulse
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.5) * 0.05
    groupRef.current.scale.setScalar(pulse)

    if (coremat.current) coremat.current.opacity = op * 0.22
    if (outerMat.current) outerMat.current.opacity = op * 0.08
    if (ringMat.current) ringMat.current.opacity = op * 0.35
    if (particlesMat.current) particlesMat.current.opacity = op * 0.55
  })

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Bright core */}
      <mesh>
        <icosahedronGeometry args={[1.8, 2]} />
        <meshBasicMaterial ref={coremat} color="#C084FC" wireframe transparent opacity={0.22} depthWrite={false} />
      </mesh>
      {/* Soft outer shell */}
      <mesh>
        <icosahedronGeometry args={[3.2, 1]} />
        <meshBasicMaterial ref={outerMat} color="#A855F7" wireframe transparent opacity={0.08} depthWrite={false} />
      </mesh>
      {/* Equatorial ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.4, 0.05, 3, 60]} />
        <meshBasicMaterial ref={ringMat} color="#C084FC" transparent opacity={0.35} depthWrite={false} />
      </mesh>
      {/* Orbiting particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particleGeo, 3]} />
        </bufferGeometry>
        <pointsMaterial ref={particlesMat} color="#E0D0FF" size={0.18} transparent opacity={0.55} sizeAttenuation depthWrite={false} />
      </points>
      <pointLight color="#A855F7" intensity={4} distance={12} />
    </group>
  )
}

// ─── Shooting Stars ──────────────────────────────────────────────────────────

interface ShootingStar {
  line: THREE.Line
  vel: { x: number; y: number }
  mat: THREE.LineBasicMaterial
  life: number
  maxLife: number
}

function ShootingStars({ isMobile }: { isMobile?: boolean }) {
  const { scene } = useThree()
  const starsRef = useRef<ShootingStar[]>([])
  const nextSpawn = useRef(3 + Math.random() * 5)

  useEffect(() => {
    return () => {
      starsRef.current.forEach(({ line }) => {
        scene.remove(line)
        line.geometry.dispose()
      })
      starsRef.current = []
    }
  }, [scene])

  useFrame((_, delta) => {
    if (isMobile) return
    nextSpawn.current -= delta

    if (nextSpawn.current <= 0 && starsRef.current.length < 2) {
      nextSpawn.current = 5 + Math.random() * 8

      // Spawn from upper region, streak diagonally down
      const x = (Math.random() - 0.5) * 38
      const y = 8 + Math.random() * 6
      const z = (Math.random() - 0.5) * 4

      const speed = 20 + Math.random() * 14
      const angle = Math.PI / 4 + (Math.random() - 0.5) * (Math.PI / 5)
      const dir = Math.random() > 0.5 ? 1 : -1
      const vx = Math.cos(angle) * speed * dir
      const vy = -Math.sin(angle) * speed

      // Trail length
      const trailLen = 2.8 + Math.random() * 1.6
      const norm = Math.sqrt(vx * vx + vy * vy)
      const tx = (-vx / norm) * trailLen
      const ty = (-vy / norm) * trailLen

      const geo = new THREE.BufferGeometry()
      const pts = new Float32Array([x + tx, y + ty, z, x, y, z])
      geo.setAttribute('position', new THREE.BufferAttribute(pts, 3))

      const mat = new THREE.LineBasicMaterial({
        color: new THREE.Color(0.92, 0.9, 1.0),
        transparent: true,
        opacity: 0,
      })

      const line = new THREE.Line(geo, mat)
      scene.add(line)

      const life = 0.55 + Math.random() * 0.45
      starsRef.current.push({ line, vel: { x: vx, y: vy }, mat, life, maxLife: life })
    }

    const toRemove: number[] = []
    starsRef.current.forEach((star, i) => {
      star.life -= delta
      if (star.life <= 0) {
        scene.remove(star.line)
        star.line.geometry.dispose()
        star.mat.dispose()
        toRemove.push(i)
        return
      }

      const progress = 1 - star.life / star.maxLife
      const fadeIn = progress < 0.15 ? progress / 0.15 : 1
      const fadeOut = star.life / star.maxLife < 0.25 ? (star.life / star.maxLife) / 0.25 : 1
      star.mat.opacity = fadeIn * fadeOut * 0.92

      const pos = star.line.geometry.attributes.position as THREE.BufferAttribute
      pos.setXYZ(0, pos.getX(0) + star.vel.x * delta, pos.getY(0) + star.vel.y * delta, pos.getZ(0))
      pos.setXYZ(1, pos.getX(1) + star.vel.x * delta, pos.getY(1) + star.vel.y * delta, pos.getZ(1))
      pos.needsUpdate = true
    })

    for (let i = toRemove.length - 1; i >= 0; i--) {
      starsRef.current.splice(toRemove[i], 1)
    }
  })

  return null
}

// ─── Camera ──────────────────────────────────────────────────────────────────

function CameraRig({ scrollRef }: { scrollRef: React.RefObject<number> }) {
  const { camera } = useThree()

  useEffect(() => {
    camera.position.set(0, 0, 8)
    camera.lookAt(0, 0, 0)
  }, [camera])

  useFrame((state) => {
    const scroll = scrollRef.current ?? 0
    const t = state.clock.elapsedTime
    // Subtle drift: gentle yaw and pitch, plus slow z-push through space
    camera.position.z = 8 - scroll * 0.6
    camera.position.x = Math.sin(t * 0.05) * 0.3
    camera.position.y = Math.sin(t * 0.04) * 0.2
  })

  return null
}

// ─── Main export ─────────────────────────────────────────────────────────────

interface SpaceBackgroundProps {
  scrollProgressRef: React.RefObject<number>
  isMobile?: boolean
}

export default function SpaceBackground({ scrollProgressRef, isMobile = false }: SpaceBackgroundProps) {
  const particleCount = isMobile ? 2500 : 6000

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      <Canvas
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, isMobile ? 1 : 1.5]}
        style={{ background: 'transparent' }}
      >
        <CameraRig scrollRef={scrollProgressRef} />
        <StarField count={particleCount} />

        {/* Scroll-driven planets */}
        <Planet0Nebula scrollRef={scrollProgressRef} />
        <Planet1Ringed scrollRef={scrollProgressRef} />
        <Planet2Moon scrollRef={scrollProgressRef} />
        <Planet3ContactGlow scrollRef={scrollProgressRef} />

        {/* Shooting stars (desktop only, respects isMobile) */}
        <ShootingStars isMobile={isMobile} />
      </Canvas>
    </div>
  )
}
