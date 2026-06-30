'use client'

import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const PARTICLE_COUNT = 6000
const PARTICLE_COUNT_MOBILE = 2500

function StarField({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null)
  const mouseRef = useRef({ x: 0, y: 0 })

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      // Spread in a large sphere
      const radius = Math.random() * 80 + 10
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i3 + 2] = radius * Math.cos(phi)

      // Star colors: white, pale blue, soft purple
      const colorChoice = Math.random()
      if (colorChoice < 0.5) {
        // White/pale blue stars
        colors[i3] = 0.85 + Math.random() * 0.15
        colors[i3 + 1] = 0.85 + Math.random() * 0.15
        colors[i3 + 2] = 1.0
      } else if (colorChoice < 0.8) {
        // Purple stars
        colors[i3] = 0.65 + Math.random() * 0.2
        colors[i3 + 1] = 0.3 + Math.random() * 0.2
        colors[i3 + 2] = 0.9 + Math.random() * 0.1
      } else {
        // Bright white core stars
        colors[i3] = 1.0
        colors[i3 + 1] = 1.0
        colors[i3 + 2] = 1.0
      }
    }

    return { positions, colors }
  }, [count])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 0.3
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 0.3
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useFrame((state) => {
    if (!pointsRef.current) return
    const t = state.clock.elapsedTime

    // Slow rotation
    pointsRef.current.rotation.y = t * 0.02
    pointsRef.current.rotation.x = t * 0.008

    // Smooth mouse parallax
    pointsRef.current.rotation.y +=
      (mouseRef.current.x - pointsRef.current.rotation.y) * 0.01
    pointsRef.current.rotation.x +=
      (mouseRef.current.y - pointsRef.current.rotation.x) * 0.01
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.12}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

function WireframeSphere() {
  const meshRef = useRef<THREE.Mesh>(null)
  const innerRef = useRef<THREE.Mesh>(null)
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 1.5
      mouseRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 1.5
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useFrame((state) => {
    if (!meshRef.current || !innerRef.current) return
    const t = state.clock.elapsedTime

    meshRef.current.rotation.y = t * 0.25
    meshRef.current.rotation.x = t * 0.12

    innerRef.current.rotation.y = -t * 0.15
    innerRef.current.rotation.z = t * 0.08

    // Mouse influence on rotation
    meshRef.current.rotation.y += mouseRef.current.x * 0.05
    meshRef.current.rotation.x += mouseRef.current.y * 0.05

    // Subtle float
    meshRef.current.position.y = Math.sin(t * 0.5) * 0.15
  })

  return (
    <group position={[0, 0, 0]}>
      {/* Outer wireframe sphere */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2.4, 2]} />
        <meshBasicMaterial
          color="#7C3AED"
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Inner glowing sphere */}
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshBasicMaterial
          color="#C084FC"
          wireframe
          transparent
          opacity={0.2}
        />
      </mesh>

      {/* Core glow point light */}
      <pointLight color="#7C3AED" intensity={3} distance={8} />

      {/* Ambient fill */}
      <ambientLight color="#2d0a5c" intensity={0.5} />
    </group>
  )
}

function NebulaParticles() {
  const ref = useRef<THREE.Points>(null)

  const geometry = useMemo(() => {
    const count = 400
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const angle = Math.random() * Math.PI * 2
      const radius = Math.random() * 6 + 2
      const spread = (Math.random() - 0.5) * 4

      positions[i3] = Math.cos(angle) * radius + spread
      positions[i3 + 1] = (Math.random() - 0.5) * 4
      positions[i3 + 2] = Math.sin(angle) * radius + spread

      // Nebula colors: purple to violet
      colors[i3] = 0.5 + Math.random() * 0.3
      colors[i3 + 1] = 0.15 + Math.random() * 0.2
      colors[i3 + 2] = 0.8 + Math.random() * 0.2
    }

    return { positions, colors }
  }, [])

  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.05
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[geometry.positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[geometry.colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.5}
        vertexColors
        transparent
        opacity={0.4}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

function CameraSetup() {
  const { camera } = useThree()

  useEffect(() => {
    camera.position.set(0, 0, 8)
    camera.lookAt(0, 0, 0)
  }, [camera])

  return null
}

interface GalaxySceneProps {
  isMobile?: boolean
}

export default function GalaxyScene({ isMobile = false }: GalaxySceneProps) {
  const particleCount = isMobile ? PARTICLE_COUNT_MOBILE : PARTICLE_COUNT

  return (
    <Canvas
      gl={{
        antialias: false,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      dpr={[1, isMobile ? 1 : 1.5]}
      style={{ background: 'transparent' }}
    >
      <CameraSetup />
      <StarField count={particleCount} />
      <WireframeSphere />
      {!isMobile && <NebulaParticles />}
    </Canvas>
  )
}
