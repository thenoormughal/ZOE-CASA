
import { useRef, useLayoutEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrthographicCamera, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'

const palette = {
  floor: '#c8bba6',
  wall: '#e4ded3',
  timber: '#96785b',
  sofa: '#d8cebd',
  dark: '#38342f',
  cushion: '#b4a38b',
  stone: '#e9e4da',
}

// ========================================
// BASIC ARCHITECTURAL BLOCK
// ========================================

function Block({
  position,
  size,
  color,
  roughness = 0.8,
  rotation = [0, 0, 0],
}) {
  return (
    <mesh
      position={position}
      rotation={rotation}
      castShadow
      receiveShadow
    >
      <boxGeometry args={size} />

      <meshStandardMaterial
        color={color}
        roughness={roughness}
      />
    </mesh>
  )
}

// ========================================
// FLOORING
// ========================================

function Floor() {
  return (
    <group>
      <Block
        position={[0, -0.15, 0]}
        size={[6.5, 0.3, 5.5]}
        color={palette.floor}
      />

      {Array.from({ length: 13 }, (_, i) => (
        <Block
          key={i}
          position={[-3 + i * 0.5, 0.008, 0]}
          size={[0.012, 0.012, 5.45]}
          color="#a89a84"
        />
      ))}

      <Block
        position={[0.5, 0.025, 0.7]}
        size={[3.8, 0.04, 3.2]}
        color="#e2dbce"
      />
    </group>
  )
}

// ========================================
// WALLS AND WINDOWS
// ========================================

function Walls() {
  return (
    <group>
      {/* Back wall */}

      <Block
        position={[0, 1.8, -2.65]}
        size={[6.5, 3.6, 0.2]}
        color={palette.wall}
      />

      {/* Timber feature wall */}

      <Block
        position={[-1.4, 1.8, -2.49]}
        size={[3.3, 3.6, 0.12]}
        color={palette.timber}
      />

      {Array.from({ length: 21 }, (_, i) => (
        <Block
          key={i}
          position={[-2.95 + i * 0.15, 1.8, -2.39]}
          size={[0.075, 3.6, 0.1]}
          color="#795e46"
        />
      ))}

      {/* Television */}

      <Block
        position={[-1.35, 2, -2.25]}
        size={[2.3, 1.25, 0.1]}
        color="#242424"
        roughness={0.3}
      />

      {/* Floating console */}

      <Block
        position={[-1.35, 0.6, -2.15]}
        size={[2.9, 0.35, 0.65]}
        color="#a28c72"
      />

      {/* Side wall */}

      <Block
        position={[-3.15, 0.4, 0]}
        size={[0.2, 0.8, 5.5]}
        color={palette.wall}
      />

      <Block
        position={[-3.15, 3.35, 0]}
        size={[0.2, 0.5, 5.5]}
        color={palette.wall}
      />

      <Block
        position={[-3.15, 1.8, -2.15]}
        size={[0.2, 3.6, 1.2]}
        color={palette.wall}
      />

      <Block
        position={[-3.15, 1.8, 2.15]}
        size={[0.2, 3.6, 1.2]}
        color={palette.wall}
      />

      {/* Window frames */}

      {[-1.5, 0, 1.5].map((z) => (
        <Block
          key={z}
          position={[-3.15, 1.95, z]}
          size={[0.12, 2.35, 0.065]}
          color={palette.dark}
        />
      ))}

      <Block
        position={[-3.15, 1.95, 0]}
        size={[0.12, 0.065, 3.1]}
        color={palette.dark}
      />

      {/* Window glass */}

      <mesh position={[-3.15, 1.95, 0]}>
        <boxGeometry args={[0.025, 2.3, 3.1]} />

        <meshPhysicalMaterial
          color="#d9e4e3"
          transparent
          opacity={0.18}
          roughness={0.1}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}

// ========================================
// SECTIONAL SOFA
// ========================================

function Sofa() {
  return (
    <group position={[1.5, 0, 1.45]}>
      <Block
        position={[0, 0.3, 0]}
        size={[3, 0.5, 1.05]}
        color={palette.sofa}
      />

      <Block
        position={[0, 0.78, 0.43]}
        size={[3, 0.65, 0.25]}
        color={palette.sofa}
      />

      {/* Seat cushions */}

      {[-1, 0, 1].map((x) => (
        <Block
          key={x}
          position={[x, 0.61, -0.06]}
          size={[0.95, 0.22, 0.8]}
          color="#e3d9c8"
        />
      ))}

      {/* Armrests */}

      <Block
        position={[-1.42, 0.68, 0]}
        size={[0.25, 0.6, 1.1]}
        color={palette.sofa}
      />

      <Block
        position={[1.42, 0.68, 0]}
        size={[0.25, 0.6, 1.1]}
        color={palette.sofa}
      />

      {/* Sectional extension */}

      <Block
        position={[1.02, 0.3, -0.95]}
        size={[0.95, 0.5, 1.25]}
        color={palette.sofa}
      />

      <Block
        position={[1.02, 0.61, -0.95]}
        size={[0.9, 0.22, 1.25]}
        color="#e3d9c8"
      />

      {/* Decorative cushions */}

      {[-0.95, 0.85].map((x) => (
        <Block
          key={x}
          position={[x, 0.96, 0.18]}
          size={[0.48, 0.48, 0.2]}
          color={palette.cushion}
          rotation={[0, 0, x * 0.15]}
        />
      ))}
    </group>
  )
}

// ========================================
// COFFEE TABLE
// ========================================

function CoffeeTable() {
  return (
    <group position={[0.25, 0, -0.1]}>
      <mesh position={[0, 0.48, 0]} castShadow>
        <cylinderGeometry args={[0.8, 0.8, 0.12, 64]} />

        <meshStandardMaterial color={palette.stone} />
      </mesh>

      <mesh position={[0, 0.22, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.32, 0.42, 32]} />

        <meshStandardMaterial color={palette.dark} />
      </mesh>

      {/* Decorative book */}

      <Block
        position={[0.2, 0.56, 0.15]}
        size={[0.35, 0.045, 0.25]}
        color="#88735c"
      />

      {/* Decorative vase */}

      <mesh position={[-0.25, 0.68, -0.1]} castShadow>
        <cylinderGeometry args={[0.09, 0.15, 0.28, 24]} />

        <meshStandardMaterial color="#a79b86" />
      </mesh>
    </group>
  )
}

// ========================================
// ACCENT CHAIR
// ========================================

function Chair() {
  return (
    <group
      position={[-1.9, 0, 0.7]}
      rotation={[0, -0.5, 0]}
    >
      <Block
        position={[0, 0.42, 0]}
        size={[0.95, 0.25, 0.95]}
        color="#b9a58b"
      />

      <Block
        position={[0, 0.85, 0.4]}
        size={[0.95, 0.75, 0.22]}
        color="#b9a58b"
      />

      {[-0.35, 0.35].map((x) =>
        [-0.35, 0.35].map((z) => (
          <Block
            key={`${x}-${z}`}
            position={[x, 0.18, z]}
            size={[0.08, 0.36, 0.08]}
            color={palette.timber}
          />
        ))
      )}
    </group>
  )
}

// ========================================
// INDOOR PLANT
// ========================================

function Plant() {
  return (
    <group position={[2.55, 0, -1.9]}>
      <mesh position={[0, 0.3, 0]} castShadow>
        <cylinderGeometry args={[0.32, 0.24, 0.6, 32]} />

        <meshStandardMaterial color="#b6aa96" />
      </mesh>

      <mesh position={[0, 0.95, 0]}>
        <cylinderGeometry args={[0.035, 0.05, 1.1, 12]} />

        <meshStandardMaterial color="#69533a" />
      </mesh>

      {Array.from({ length: 12 }, (_, i) => {
        const angle = i * 2.4

        return (
          <mesh
            key={i}
            position={[
              Math.sin(angle) * 0.3,
              1.15 + (i % 4) * 0.18,
              Math.cos(angle) * 0.3,
            ]}
            rotation={[0.4, angle, 0.5]}
            scale={[0.22, 0.42, 0.09]}
            castShadow
          >
            <sphereGeometry args={[1, 16, 12]} />

            <meshStandardMaterial color="#657553" />
          </mesh>
        )
      })}
    </group>
  )
}

// ========================================
// PENDANT LIGHTING
// ========================================

function Pendant() {
  return (
    <group position={[0.25, 0, -0.1]}>
      <mesh position={[0, 3.65, 0]}>
        <cylinderGeometry args={[0.018, 0.018, 1, 12]} />

        <meshStandardMaterial color="#555047" />
      </mesh>

      <mesh position={[0, 3.05, 0]} castShadow>
        <coneGeometry args={[0.5, 0.45, 48, 1, true]} />

        <meshStandardMaterial
          color="#9d896c"
          metalness={0.55}
          roughness={0.4}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh position={[0, 2.85, 0]}>
        <sphereGeometry args={[0.13, 24, 24]} />

        <meshStandardMaterial
          color="#fff0cf"
          emissive="#ffe0a3"
          emissiveIntensity={1.5}
        />
      </mesh>

      <pointLight
        position={[0, 2.75, 0]}
        color="#ffe1b3"
        intensity={8}
        distance={5}
      />
    </group>
  )
}

// ========================================
// AUTOMATIC ARCHITECTURAL ANIMATION
// ========================================

function Room({ reducedMotion }) {
  const room = useRef()
  const floor = useRef()
  const walls = useRef()
  const furniture = useRef()
  const lighting = useRef()

  const elapsed = useRef(0)

  useFrame((state, delta) => {
    if (reducedMotion) return

    if (
      !room.current ||
      !floor.current ||
      !walls.current ||
      !furniture.current ||
      !lighting.current
    ) {
      return
    }

    elapsed.current += Math.min(delta, 0.1)

    // Complete animation duration: 24 seconds

    const time = elapsed.current % 24

    let explosion = 0
    let rotation = 0

    // PHASE 01
    // Automatically assemble the room
    // Duration: 0 - 4 seconds

    if (time < 4) {
      explosion =
        1 - THREE.MathUtils.smoothstep(time, 0, 4)

      rotation = 0
    }

    // PHASE 02
    // Hold assembled position
    // Duration: 4 - 6 seconds

    else if (time < 6) {
      explosion = 0
      rotation = 0
    }

    // PHASE 03
    // Smooth 360-degree rotation
    // Duration: 6 - 18 seconds

    else if (time < 18) {
      explosion = 0

      const progress = (time - 6) / 12

      const smoothRotation =
        THREE.MathUtils.smoothstep(progress, 0, 1)

      rotation = smoothRotation * Math.PI * 2
    }

    // PHASE 04
    // Automatically explode the room
    // Duration: 18 - 22 seconds

    else if (time < 22) {
      explosion =
        THREE.MathUtils.smoothstep(time, 18, 22)

      rotation = Math.PI * 2
    }

    // PHASE 05
    // Hold exploded position
    // Duration: 22 - 24 seconds

    else {
      explosion = 1
      rotation = Math.PI * 2
    }

    // Individual architectural layers

    floor.current.position.y =
      -explosion * 0.65

    walls.current.position.y =
      explosion * 1.5

    furniture.current.position.y =
      explosion * 0.45

    lighting.current.position.y =
      explosion * 2.1

    // Rotate around the room's central axis

    room.current.rotation.y = rotation

    // Keep model fixed in the center

    room.current.position.x = 0
    room.current.position.z = 0

    // Subtle mouse-based vertical perspective

    room.current.rotation.x = THREE.MathUtils.damp(
      room.current.rotation.x,
      state.pointer.y * 0.025,
      3,
      delta
    )
  })

  return (
    <group ref={room}>
      <group
        ref={floor}
        position={[0, reducedMotion ? 0 : -0.65, 0]}
      >
        <Floor />
      </group>

      <group
        ref={walls}
        position={[0, reducedMotion ? 0 : 1.5, 0]}
      >
        <Walls />
      </group>

      <group
        ref={furniture}
        position={[0, reducedMotion ? 0 : 0.45, 0]}
      >
        <Sofa />
        <CoffeeTable />
        <Chair />
        <Plant />
      </group>

      <group
        ref={lighting}
        position={[0, reducedMotion ? 0 : 2.1, 0]}
      >
        <Pendant />
      </group>
    </group>
  )
}

// ========================================
// RESPONSIVE ARCHITECTURAL CAMERA
// ========================================

function RoomCamera() {
  const cameraRef = useRef()

  const { size } = useThree()

  useLayoutEffect(() => {
    const camera = cameraRef.current

    if (!camera) return

    camera.position.set(10, 8, 12)

    camera.lookAt(0, 2.2, 0)

    camera.zoom = Math.min(
      size.width / 10.5,
      size.height / 8.5
    )

    camera.updateProjectionMatrix()
  }, [size.width, size.height])

  return (
    <OrthographicCamera
      ref={cameraRef}
      makeDefault
      near={0.1}
      far={100}
    />
  )
}

// ========================================
// MAIN THREE.JS SCENE
// ========================================

export default function ArchitecturalRoom() {
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      frameloop={reducedMotion ? 'demand' : 'always'}
      gl={{
        antialias: true,
        alpha: true,
      }}
    >
      <RoomCamera />

      {/* Ambient lighting */}

      <ambientLight intensity={1.4} />

      {/* Primary lighting */}

      <directionalLight
        position={[5, 10, 5]}
        intensity={2.5}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
      />

      {/* Secondary lighting */}

      <directionalLight
        position={[-5, 5, -5]}
        intensity={0.7}
      />

      {/* Animated architectural model */}

      <Room reducedMotion={reducedMotion} />

      {/* Ground shadows */}

      <ContactShadows
        position={[0, -1, 0]}
        opacity={0.3}
        scale={15}
        blur={3}
        far={6}
        resolution={256}
        frames={reducedMotion ? 1 : Infinity}
      />
    </Canvas>
  )
}
