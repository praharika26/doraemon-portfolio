"use client"

import { useRef, useEffect } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { Clock } from "three"

interface DoraemonSceneProps {
  activeSection: number
}

export default function DoraemonScene({ activeSection }: DoraemonSceneProps) {
  const doraemonRef = useRef<THREE.Group>(null)
  const targetPosition = useRef(new THREE.Vector3(0, 0, 0))
  const clock = useRef(new Clock()).current

  // Update target position based on active section
  useEffect(() => {
    const positions = [
      new THREE.Vector3(0, 1, 0), // About
      new THREE.Vector3(-1, 0, 0), // Skills
      new THREE.Vector3(1, -1, 0), // Works
      new THREE.Vector3(0, -2, 0), // Social
    ]
    targetPosition.current = positions[activeSection] || positions[0]
  }, [activeSection])

  useFrame(() => {
    if (doraemonRef.current) {
      // Smooth movement to target position
      doraemonRef.current.position.lerp(targetPosition.current, 0.05)

      // Floating animation
      doraemonRef.current.position.y += Math.sin(clock.getElapsedTime() * 2) * 0.02

      // Gentle rotation
      doraemonRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.5) * 0.1
    }
  })

  return (
    <group ref={doraemonRef}>
      {/* Doraemon Body */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshStandardMaterial color="#00A1E4" />
      </mesh>

      {/* Doraemon Head */}
      <mesh position={[0, 1.2, 0]}>
        <sphereGeometry args={[0.9, 32, 32]} />
        <meshStandardMaterial color="#00A1E4" />
      </mesh>

      {/* White Face */}
      <mesh position={[0, 1.2, 0.7]}>
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>

      {/* Eyes */}
      <mesh position={[-0.25, 1.5, 1.2]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
      <mesh position={[0.25, 1.5, 1.2]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>

      {/* Eye pupils */}
      <mesh position={[-0.25, 1.5, 1.3]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      <mesh position={[0.25, 1.5, 1.3]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="#000000" />
      </mesh>

      {/* Nose */}
      <mesh position={[0, 1.3, 1.3]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#FF6B6B" />
      </mesh>

      {/* Bell */}
      <mesh position={[0, 0.3, 0.7]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#FFCC00" />
      </mesh>

      {/* Propeller */}
      <group position={[0, 2.2, 0]} rotation={[0, 0, 0]}>
        <mesh>
          <cylinderGeometry args={[0.05, 0.05, 0.3]} />
          <meshStandardMaterial color="#FF6B6B" />
        </mesh>
        <mesh rotation={[0, clock.getElapsedTime() * 10, 0]}>
          <boxGeometry args={[1.5, 0.02, 0.1]} />
          <meshStandardMaterial color="#FFCC00" />
        </mesh>
      </group>

      {/* Arms */}
      <mesh position={[-0.9, 0.5, 0]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color="#00A1E4" />
      </mesh>
      <mesh position={[0.9, 0.5, 0]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color="#00A1E4" />
      </mesh>

      {/* Hands */}
      <mesh position={[-1.2, 0.3, 0]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
      <mesh position={[1.2, 0.3, 0]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
    </group>
  )
}
