"use client"

import { useRef, useMemo } from "react"
import type * as THREE from "three"

interface DetailedFurnitureProps {
  type:
    | "sofa"
    | "coffee-table"
    | "tv-stand"
    | "lamp"
    | "bookshelf"
    | "rug"
    | "plant"
    | "artwork"
    | "side-table"
    | "chair"
    | "cabinet"
    | "mirror"
    | "vase"
    | "curtain"
  style: string
  position: [number, number, number]
}

export function DetailedFurniture({ type, style, position }: DetailedFurnitureProps) {
  const groupRef = useRef<THREE.Group>(null)

  const colors = useMemo(() => {
    if (style === "luxury") {
      return {
        primary: "#3c2415",
        accent: "#8b6f47",
        metal: "#c9a961",
        fabric: "#6b4423",
        wood: "#4a2f1a",
        leather: "#654321",
        marble: "#f5f5dc",
      }
    } else if (style === "modern") {
      return {
        primary: "#4a5568",
        accent: "#718096",
        metal: "#a0aec0",
        fabric: "#2d3748",
        wood: "#1a202c",
        leather: "#2c3e50",
        marble: "#ecf0f1",
      }
    } else if (style === "traditional") {
      return {
        primary: "#8b4513",
        accent: "#a0522d",
        metal: "#b8860b",
        fabric: "#d2691e",
        wood: "#654321",
        leather: "#8b4513",
        marble: "#ffe4c4",
      }
    } else {
      return {
        primary: "#f7f7f7",
        accent: "#e0e0e0",
        metal: "#9e9e9e",
        fabric: "#bdbdbd",
        wood: "#757575",
        leather: "#9e9e9e",
        marble: "#fafafa",
      }
    }
  }, [style])

  if (type === "sofa") {
    return (
      <group ref={groupRef} position={position}>
        <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.8, 0.8, 1.5]} />
          <meshStandardMaterial
            color={colors.fabric}
            roughness={0.82}
            metalness={0.02}
            envMapIntensity={0.4}
            normalScale={[0.3, 0.3]}
          />
        </mesh>

        {/* Backrest with enhanced texture */}
        <mesh position={[0, 0.95, -0.6]} castShadow receiveShadow>
          <boxGeometry args={[3.8, 0.8, 0.3]} />
          <meshStandardMaterial color={colors.fabric} roughness={0.78} metalness={0.02} />
        </mesh>

        {/* Armrests with padding detail */}
        <mesh position={[-1.8, 0.7, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.3, 1, 1.5]} />
          <meshStandardMaterial color={colors.fabric} roughness={0.8} metalness={0.02} />
        </mesh>
        <mesh position={[1.8, 0.7, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.3, 1, 1.5]} />
          <meshStandardMaterial color={colors.fabric} roughness={0.8} metalness={0.02} />
        </mesh>

        {/* Seat cushions with realistic padding */}
        {[-1, 0, 1].map((x, i) => (
          <mesh key={`cushion-${i}`} position={[x, 0.85, 0.15]} castShadow>
            <boxGeometry args={[0.9, 0.2, 1]} />
            <meshStandardMaterial color={colors.accent} roughness={0.85} metalness={0.01} />
          </mesh>
        ))}

        {/* Decorative throw pillows with varied colors */}
        {[-1.3, 1.3].map((x, i) => (
          <mesh key={`pillow-${i}`} position={[x, 1.05, -0.25]} rotation={[0, 0, i === 0 ? 0.15 : -0.15]} castShadow>
            <boxGeometry args={[0.35, 0.35, 0.12]} />
            <meshStandardMaterial color={i === 0 ? "#c19a6b" : "#8b7355"} roughness={0.72} />
          </mesh>
        ))}

        {/* Realistic wooden legs with grain */}
        {[
          [-1.6, -0.6],
          [1.6, -0.6],
          [-1.6, 0.6],
          [1.6, 0.6],
        ].map(([x, z], i) => (
          <mesh key={`leg-${i}`} position={[x, 0.15, z]} castShadow>
            <cylinderGeometry args={[0.05, 0.07, 0.3, 16]} />
            <meshStandardMaterial color={colors.wood} roughness={0.28} metalness={0.42} />
          </mesh>
        ))}
      </group>
    )
  }

  if (type === "coffee-table") {
    return (
      <group ref={groupRef} position={position}>
        <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
          <boxGeometry args={[2, 0.08, 1]} />
          <meshStandardMaterial color={colors.wood} roughness={0.22} metalness={0.18} envMapIntensity={1.2} />
        </mesh>

        {/* Glass/Marble top with realistic reflection */}
        <mesh position={[0, 0.42, 0]} receiveShadow>
          <boxGeometry args={[1.95, 0.03, 0.95]} />
          <meshPhysicalMaterial
            color={colors.marble}
            transparent
            opacity={0.25}
            roughness={0.01}
            metalness={0.98}
            transmission={0.9}
            thickness={0.3}
            clearcoat={1}
            clearcoatRoughness={0.02}
            envMapIntensity={2}
          />
        </mesh>

        {/* Decorative books */}
        <mesh position={[-0.5, 0.46, 0]} castShadow>
          <boxGeometry args={[0.25, 0.05, 0.35]} />
          <meshStandardMaterial color="#8b4513" roughness={0.75} />
        </mesh>

        {/* Decorative vase with metallic finish */}
        <mesh position={[0.5, 0.52, 0]} castShadow>
          <cylinderGeometry args={[0.07, 0.09, 0.22, 20]} />
          <meshStandardMaterial color={colors.metal} roughness={0.15} metalness={0.92} envMapIntensity={1.5} />
        </mesh>

        {/* Enhanced table legs */}
        {[
          [-0.85, -0.42],
          [0.85, -0.42],
          [-0.85, 0.42],
          [0.85, 0.42],
        ].map(([x, z], i) => (
          <mesh key={`leg-${i}`} position={[x, 0.18, z]} castShadow>
            <cylinderGeometry args={[0.04, 0.05, 0.36, 12]} />
            <meshStandardMaterial color={colors.wood} roughness={0.3} metalness={0.35} />
          </mesh>
        ))}
      </group>
    )
  }

  if (type === "tv-stand") {
    return (
      <group ref={groupRef} position={position}>
        <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.2, 1, 0.5]} />
          <meshStandardMaterial color={colors.wood} roughness={0.32} metalness={0.15} envMapIntensity={0.8} />
        </mesh>

        {/* Cabinet top with polished finish */}
        <mesh position={[0, 1.01, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.3, 0.07, 0.55]} />
          <meshStandardMaterial color={colors.wood} roughness={0.22} metalness={0.28} envMapIntensity={1.2} />
        </mesh>

        {/* TV frame with realistic bezel */}
        <mesh position={[0, 1.45, 0]} castShadow>
          <boxGeometry args={[2.5, 1.4, 0.1]} />
          <meshStandardMaterial color="#0a0a0a" roughness={0.15} metalness={0.88} />
        </mesh>

        {/* TV screen with cinematic glow */}
        <mesh position={[0, 1.45, 0.06]} castShadow>
          <boxGeometry args={[2.4, 1.3, 0.01]} />
          <meshStandardMaterial
            color="#000000"
            emissive="#1a2a3a"
            emissiveIntensity={0.5}
            roughness={0.01}
            metalness={0.08}
          />
        </mesh>

        {/* TV stand with metallic base */}
        <mesh position={[0, 1.09, 0]} castShadow>
          <cylinderGeometry args={[0.15, 0.22, 0.1, 20]} />
          <meshStandardMaterial color={colors.metal} roughness={0.18} metalness={0.95} envMapIntensity={1.8} />
        </mesh>

        {/* Sound bar with mesh grille effect */}
        <mesh position={[0, 1.11, 0.32]} castShadow>
          <boxGeometry args={[1.8, 0.07, 0.1]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.25} metalness={0.78} />
        </mesh>

        {/* Cabinet legs */}
        {[
          [-1.45, -0.2],
          [1.45, -0.2],
          [-1.45, 0.2],
          [1.45, 0.2],
        ].map(([x, z], i) => (
          <mesh key={`leg-${i}`} position={[x, 0.08, z]} castShadow>
            <cylinderGeometry args={[0.035, 0.045, 0.16, 12]} />
            <meshStandardMaterial color={colors.wood} roughness={0.25} metalness={0.48} />
          </mesh>
        ))}
      </group>
    )
  }

  if (type === "lamp") {
    return (
      <group ref={groupRef} position={position}>
        <mesh position={[0, 0, 0]} castShadow>
          <cylinderGeometry args={[0.13, 0.18, 0.04, 20]} />
          <meshStandardMaterial color={colors.metal} roughness={0.12} metalness={0.95} envMapIntensity={2} />
        </mesh>

        {/* Lamp pole with premium finish */}
        <mesh position={[0, 0.45, 0]} castShadow>
          <cylinderGeometry args={[0.018, 0.018, 0.9, 12]} />
          <meshStandardMaterial color={colors.metal} roughness={0.2} metalness={0.9} />
        </mesh>

        {/* Fabric lampshade with realistic texture */}
        <mesh position={[0, 0.95, 0]} castShadow receiveShadow>
          <coneGeometry args={[0.22, 0.28, 20, 1, true]} />
          <meshStandardMaterial
            color="#f5e6d3"
            roughness={0.88}
            side={2}
            emissive="#fff4e6"
            emissiveIntensity={0.3}
            transparent
            opacity={0.95}
          />
        </mesh>

        {/* Warm bulb with realistic glow */}
        <mesh position={[0, 0.88, 0]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshStandardMaterial color="#fff9e0" emissive="#fff4e6" emissiveIntensity={1.5} transparent opacity={0.85} />
        </mesh>

        <pointLight position={[0, 0.9, 0]} intensity={0.8} distance={3.5} color="#fff4e6" decay={2} castShadow />
      </group>
    )
  }

  if (type === "plant") {
    return (
      <group ref={groupRef} position={position}>
        <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.13, 0.16, 0.36, 20]} />
          <meshStandardMaterial color={colors.accent} roughness={0.42} metalness={0.22} envMapIntensity={0.6} />
        </mesh>

        {/* Soil with organic texture */}
        <mesh position={[0, 0.35, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.12, 0.04, 20]} />
          <meshStandardMaterial color="#2c1a0f" roughness={0.98} />
        </mesh>

        {/* Plant stem */}
        <mesh position={[0, 0.65, 0]} castShadow>
          <cylinderGeometry args={[0.035, 0.05, 0.55, 12]} />
          <meshStandardMaterial color="#3a4d1f" roughness={0.82} />
        </mesh>

        {/* Realistic leaves with depth */}
        {[0, 1, 2, 3, 4].map((i) => {
          const angle = (i / 5) * Math.PI * 2
          const x = Math.cos(angle) * 0.25
          const z = Math.sin(angle) * 0.25
          return (
            <group key={`leaf-${i}`} rotation={[0, angle, Math.PI / 7]}>
              <mesh position={[x, 1, z]} castShadow receiveShadow>
                <boxGeometry args={[0.07, 0.45, 0.015]} />
                <meshStandardMaterial
                  color="#2d5016"
                  roughness={0.68}
                  side={2}
                  emissive="#1a3010"
                  emissiveIntensity={0.1}
                />
              </mesh>
            </group>
          )
        })}

        {/* Foliage clusters */}
        {[0.65, 0.78, 0.88].map((y, i) => (
          <mesh key={`foliage-${i}`} position={[0, y, 0]} castShadow>
            <sphereGeometry args={[0.1 + i * 0.025, 12, 12]} />
            <meshStandardMaterial color="#3d6818" roughness={0.85} />
          </mesh>
        ))}
      </group>
    )
  }

  if (type === "rug") {
    return (
      <group ref={groupRef} position={position}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
          <planeGeometry args={[2.8, 1.8]} />
          <meshStandardMaterial color={colors.primary} roughness={0.95} metalness={0.01} />
        </mesh>
        {/* Detailed border pattern */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
          <ringGeometry args={[1.2, 1.3, 32]} />
          <meshStandardMaterial color={colors.accent} roughness={0.92} />
        </mesh>
        {/* Inner decorative circle */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.018, 0]}>
          <circleGeometry args={[0.5, 32]} />
          <meshStandardMaterial color={colors.metal} roughness={0.88} />
        </mesh>
      </group>
    )
  }

  if (type === "artwork") {
    return (
      <group ref={groupRef} position={position}>
        <mesh position={[0, 0, -0.04]} castShadow>
          <boxGeometry args={[0.9, 1.2, 0.07]} />
          <meshStandardMaterial color={colors.wood} roughness={0.32} metalness={0.25} envMapIntensity={0.8} />
        </mesh>

        {/* Canvas with realistic texture */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[0.78, 1.08, 0.015]} />
          <meshStandardMaterial color="#e8dcc8" roughness={0.72} />
        </mesh>

        {/* Abstract art pattern */}
        <mesh position={[0, 0.2, 0.01]}>
          <boxGeometry args={[0.5, 0.5, 0.005]} />
          <meshStandardMaterial color="#8b6f47" roughness={0.75} />
        </mesh>

        {/* Glass with anti-glare coating effect */}
        <mesh position={[0, 0, 0.015]}>
          <boxGeometry args={[0.78, 1.08, 0.005]} />
          <meshPhysicalMaterial
            color="#ffffff"
            transparent
            opacity={0.05}
            roughness={0.05}
            metalness={0.98}
            clearcoat={1}
            clearcoatRoughness={0.05}
            envMapIntensity={1.5}
          />
        </mesh>
      </group>
    )
  }

  if (type === "chair") {
    return (
      <group ref={groupRef} position={position}>
        <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.5, 0.1, 0.5]} />
          <meshStandardMaterial color={colors.wood} roughness={0.3} metalness={0.2} />
        </mesh>
        <mesh position={[0, 0.75, -0.2]} castShadow receiveShadow>
          <boxGeometry args={[0.5, 0.6, 0.1]} />
          <meshStandardMaterial color={colors.wood} roughness={0.35} metalness={0.18} />
        </mesh>
        {[
          [-0.2, -0.2],
          [0.2, -0.2],
          [-0.2, 0.2],
          [0.2, 0.2],
        ].map(([x, z], i) => (
          <mesh key={`leg-${i}`} position={[x, 0.23, z]} castShadow>
            <cylinderGeometry args={[0.025, 0.03, 0.45, 12]} />
            <meshStandardMaterial color={colors.wood} roughness={0.28} metalness={0.4} />
          </mesh>
        ))}
      </group>
    )
  }

  if (type === "curtain") {
    return (
      <group ref={groupRef} position={position}>
        <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
          <planeGeometry args={[1.5, 3]} />
          <meshStandardMaterial color="#f5f1ea" roughness={0.85} transparent opacity={0.8} side={2} />
        </mesh>
      </group>
    )
  }

  return null
}
