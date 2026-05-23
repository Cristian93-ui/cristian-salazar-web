import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

function WaveformMesh() {
  const meshRef = useRef()
  const linesRef = useRef([])

  const waveLines = useMemo(() => {
    const lines = []
    const count = 7
    for (let i = 0; i < count; i++) {
      const points = []
      const segments = 80
      for (let j = 0; j <= segments; j++) {
        const x = (j / segments) * 8 - 4
        points.push(new THREE.Vector3(x, 0, 0))
      }
      lines.push({ points, offset: i * 0.4, yOffset: (i - count / 2) * 0.28 })
    }
    return lines
  }, [])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    linesRef.current.forEach((line, li) => {
      if (!line) return
      const positions = line.geometry.attributes.position
      const count = positions.count
      const wave = waveLines[li]
      for (let i = 0; i <= count - 1; i++) {
        const x = (i / (count - 1)) * 8 - 4
        const freq1 = 1.2 + li * 0.3
        const freq2 = 2.1 + li * 0.2
        const amp = 0.12 + li * 0.015
        const y = wave.yOffset +
          Math.sin(x * freq1 + t * 0.9 + wave.offset) * amp +
          Math.sin(x * freq2 + t * 0.5 + wave.offset * 2) * (amp * 0.5)
        positions.setXY(i, x, y)
      }
      positions.needsUpdate = true
    })
  })

  return (
    <group>
      {waveLines.map((wave, i) => {
        const geo = new THREE.BufferGeometry()
        const pts = new Float32Array((81) * 3)
        geo.setAttribute('position', new THREE.BufferAttribute(pts, 3))
        const t = i / (waveLines.length - 1)
        const r = 0.14 + t * 0.55
        const g = 0.36 + t * 0.21
        const b = 0.96 - t * 0.35
        return (
          <line
            key={i}
            ref={el => { linesRef.current[i] = el }}
            geometry={geo}
          >
            <lineBasicMaterial color={new THREE.Color(r, g, b)} transparent opacity={0.4 + t * 0.4} linewidth={1} />
          </line>
        )
      })}
    </group>
  )
}

function FloatingSphere() {
  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={0.8}>
      <mesh position={[2.8, 0.4, -1]} scale={0.9}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial
          color="#3D1E8C"
          emissive="#6D28D9"
          emissiveIntensity={0.3}
          roughness={0.1}
          metalness={0.8}
          distort={0.35}
          speed={2}
          transparent
          opacity={0.7}
        />
      </mesh>
    </Float>
  )
}

function ParticleField() {
  const count = 120
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 12
      arr[i * 3 + 1] = (Math.random() - 0.5) * 6
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2
    }
    return arr
  }, [])

  const geoRef = useRef()
  useFrame(({ clock }) => {
    if (!geoRef.current) return
    const t = clock.getElapsedTime() * 0.15
    const pos = geoRef.current.attributes.position
    for (let i = 0; i < count; i++) {
      pos.setY(i, pos.getY(i) + Math.sin(t + i) * 0.002)
    }
    pos.needsUpdate = true
  })

  return (
    <points>
      <bufferGeometry ref={geoRef}>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#8B5CF6" size={0.025} transparent opacity={0.5} sizeAttenuation />
    </points>
  )
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 55 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.2} />
        <pointLight position={[4, 4, 4]} intensity={1.5} color="#8B5CF6" />
        <pointLight position={[-4, -2, 2]} intensity={0.8} color="#22D3EE" />
        <WaveformMesh />
        <FloatingSphere />
        <ParticleField />
      </Canvas>
    </div>
  )
}
