import { useRef, useLayoutEffect, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrthographicCamera, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

const C = {
  concrete: '#aaa9a2',
  brick: '#b66c45',
  plaster: '#eee7da',
  wood: '#92603c',
  dark: '#303638',
  grass: '#638b43',
  glass: '#91b9c8',
  soil: '#927454',
}

// BASIC 3D GEOMETRY

function Box({
  position = [0, 0, 0],
  size,
  color,
  rotation = [0, 0, 0],
  roughness = 0.8,
  metalness = 0,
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
        metalness={metalness}
      />
    </mesh>
  )
}

function Cylinder({
  position,
  radius = 0.05,
  height = 1,
  color,
  rotation = [0, 0, 0],
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow>
      <cylinderGeometry args={[radius, radius, height, 12]} />
      <meshStandardMaterial color={color} />
    </mesh>
  )
}

// SITE PLATFORM

function Site() {
  return (
    <group>
      <Box
        position={[0, -0.65, 0]}
        size={[15, 0.8, 12]}
        color="#75614c"
      />

      <Box
        position={[0, -0.22, 0]}
        size={[15, 0.12, 12]}
        color={C.soil}
      />

      {Array.from({ length: 18 }, (_, i) => (
        <Box
          key={i}
          position={[-7 + i * 0.8, -0.13, 5.7]}
          size={[0.7, 0.1, 0.3]}
          color="#bdb3a3"
        />
      ))}
    </group>
  )
}

// CONCRETE FOUNDATION

function Foundation() {
  return (
    <group>
      <Box
        position={[0, 0, 0]}
        size={[10, 0.4, 8]}
        color={C.concrete}
      />

      {[-4.7, 0, 4.7].map((x) => (
        <Box
          key={x}
          position={[x, 0.25, 0]}
          size={[0.4, 0.4, 8]}
          color="#c0bfb7"
        />
      ))}

      {[-3.8, 0, 3.8].map((z) => (
        <Box
          key={z}
          position={[0, 0.25, z]}
          size={[10, 0.4, 0.4]}
          color="#c0bfb7"
        />
      ))}

      {Array.from({ length: 22 }, (_, i) => (
        <Cylinder
          key={i}
          position={[-4.8 + i * 0.45, 0.48, 0]}
          radius={0.018}
          height={7.7}
          rotation={[Math.PI / 2, 0, 0]}
          color="#555956"
        />
      ))}
    </group>
  )
}

// STRUCTURAL COLUMNS

function Structure() {
  return (
    <group>
      {[-4.7, 0, 4.7].map((x) =>
        [-3.7, 0, 3.7].map((z) => (
          <group key={`${x}-${z}`}>
            <Box
              position={[x, 1.85, z]}
              size={[0.38, 3.3, 0.38]}
              color={C.concrete}
            />

            {[-0.12, 0.12].map((a) =>
              [-0.12, 0.12].map((b) => (
                <Cylinder
                  key={`${a}-${b}`}
                  position={[x + a, 3.85, z + b]}
                  radius={0.025}
                  height={0.8}
                  color="#51534e"
                />
              ))
            )}
          </group>
        ))
      )}

      <Box
        position={[0, 3.5, 0]}
        size={[10, 0.28, 8]}
        color={C.concrete}
      />
    </group>
  )
}

// INDIVIDUAL INSTANCED BRICKS

function BrickWall({ position, width, rotation = 0 }) {
  const bricks = useRef()

  const data = useMemo(() => {
    const result = []

    for (let row = 0; row < 14; row++) {
      for (let col = 0; col < Math.floor(width / 0.4); col++) {
        const x =
          -width / 2 + 0.2 + col * 0.4 + (row % 2) * 0.12

        if (x + 0.19 > width / 2) continue

        result.push({
          x,
          y: row * 0.21 + 0.105,
          color: new THREE.Color().setHSL(
            0.055 + ((row + col) % 5) * 0.008,
            0.42,
            0.39 + ((row * 3 + col) % 7) * 0.025
          ),
        })
      }
    }

    return result
  }, [width])

  useLayoutEffect(() => {
    const dummy = new THREE.Object3D()

    data.forEach((brick, i) => {
      dummy.position.set(brick.x, brick.y, 0)
      dummy.updateMatrix()

      bricks.current.setMatrixAt(i, dummy.matrix)
      bricks.current.setColorAt(i, brick.color)
    })

    bricks.current.instanceMatrix.needsUpdate = true
    bricks.current.instanceColor.needsUpdate = true
  }, [data])

  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <instancedMesh
        ref={bricks}
        args={[null, null, data.length]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.385, 0.195, 0.23]} />
        <meshStandardMaterial roughness={0.95} />
      </instancedMesh>
    </group>
  )
}

function Brickwork() {
  return (
    <group>
      <BrickWall position={[0, 0.2, -3.8]} width={9.6} />

      <BrickWall
        position={[-4.8, 0.2, 0]}
        width={7.6}
        rotation={Math.PI / 2}
      />

      <BrickWall
        position={[4.8, 0.2, -1.8]}
        width={3.8}
        rotation={Math.PI / 2}
      />

      <BrickWall position={[-3.2, 0.2, 3.8]} width={3} />

      <BrickWall
        position={[0, 0.2, -1.9]}
        width={3.5}
        rotation={Math.PI / 2}
      />
    </group>
  )
}

// SCAFFOLDING

function Scaffolding() {
  return (
    <group position={[5.5, 0, 0]}>
      {[-0.4, 0.4].map((x) =>
        [-3, -1, 1, 3].map((z) => (
          <Cylinder
            key={`${x}-${z}`}
            position={[x, 1.9, z]}
            height={3.8}
            radius={0.035}
            color="#d7a632"
          />
        ))
      )}

      {[1.2, 2.5, 3.7].map((y) => (
        <group key={y}>
          <Box
            position={[0, y, 0]}
            size={[0.85, 0.07, 6.2]}
            color="#a98458"
          />

          {[-0.4, 0.4].map((x) => (
            <Cylinder
              key={x}
              position={[x, y + 0.4, 0]}
              height={6}
              radius={0.035}
              rotation={[Math.PI / 2, 0, 0]}
              color="#d7a632"
            />
          ))}
        </group>
      ))}
    </group>
  )
}

// DETAILED FURNITURE

function Sofa({ position, color = '#557966' }) {
  return (
    <group position={position}>
      <RoundedBox
        args={[2.8, 0.45, 1]}
        radius={0.12}
        position={[0, 0.35, 0]}
        castShadow
      >
        <meshStandardMaterial color={color} />
      </RoundedBox>

      <RoundedBox
        args={[2.8, 0.75, 0.25]}
        radius={0.1}
        position={[0, 0.8, -0.4]}
        castShadow
      >
        <meshStandardMaterial color={color} />
      </RoundedBox>

      {[-0.9, 0, 0.9].map((x) => (
        <RoundedBox
          key={x}
          args={[0.83, 0.2, 0.76]}
          radius={0.08}
          position={[x, 0.65, 0.02]}
          castShadow
        >
          <meshStandardMaterial color={color} />
        </RoundedBox>
      ))}

      {[-1.3, 1.3].map((x) => (
        <RoundedBox
          key={x}
          args={[0.25, 0.55, 1]}
          radius={0.08}
          position={[x, 0.7, 0]}
        >
          <meshStandardMaterial color={color} />
        </RoundedBox>
      ))}

      {[-0.8, 0.8].map((x) => (
        <RoundedBox
          key={x}
          args={[0.42, 0.42, 0.17]}
          radius={0.09}
          position={[x, 0.96, -0.15]}
          rotation={[0, 0, x * 0.2]}
        >
          <meshStandardMaterial color="#d5a353" />
        </RoundedBox>
      ))}
    </group>
  )
}

function Bed({ position }) {
  return (
    <group position={position}>
      <Box
        position={[0, 0.23, 0]}
        size={[1.8, 0.4, 2.3]}
        color={C.wood}
      />

      <RoundedBox
        args={[1.75, 0.27, 2.2]}
        radius={0.08}
        position={[0, 0.55, 0]}
      >
        <meshStandardMaterial color="#f1e8da" />
      </RoundedBox>

      <RoundedBox
        args={[1.9, 1, 0.18]}
        radius={0.08}
        position={[0, 0.65, -1.1]}
      >
        <meshStandardMaterial color="#b7a18b" />
      </RoundedBox>

      {[-0.43, 0.43].map((x) => (
        <RoundedBox
          key={x}
          args={[0.7, 0.17, 0.45]}
          radius={0.08}
          position={[x, 0.76, -0.72]}
        >
          <meshStandardMaterial color="#fff8e9" />
        </RoundedBox>
      ))}

      <RoundedBox
        args={[1.77, 0.12, 1.2]}
        radius={0.05}
        position={[0, 0.74, 0.42]}
      >
        <meshStandardMaterial color="#8d6953" />
      </RoundedBox>
    </group>
  )
}

function Interiors() {
  return (
    <group>
      <Box
        position={[0, 0.25, 0]}
        size={[9.5, 0.08, 7.5]}
        color="#e2d4bb"
      />

      <Sofa position={[-2.7, 0.3, 1.5]} />

      <Cylinder
        position={[-2.7, 0.65, 2.8]}
        radius={0.65}
        height={0.12}
        color="#f4ebda"
      />

      <Cylinder
        position={[-2.7, 0.46, 2.8]}
        radius={0.19}
        height={0.3}
        color={C.wood}
      />

      <Bed position={[-2.6, 0.3, -2]} />

      <Bed position={[2.5, 0.3, -2]} />

      {/* Kitchen cabinetry */}

      {Array.from({ length: 5 }, (_, i) => (
        <group key={i}>
          <Box
            position={[1.1 + i * 0.65, 0.75, 1.2]}
            size={[0.62, 0.9, 0.7]}
            color={C.wood}
          />

          <Box
            position={[1.1 + i * 0.65, 1.2, 1.2]}
            size={[0.65, 0.08, 0.76]}
            color="#f0eae0"
          />
        </group>
      ))}

      {/* Kitchen island */}

      <Box
        position={[2.6, 0.75, 2.8]}
        size={[2.4, 0.9, 0.85]}
        color="#58695b"
      />

      <Box
        position={[2.6, 1.23, 2.8]}
        size={[2.6, 0.1, 1]}
        color="#f2ede2"
      />

      {/* Staircase */}

      {Array.from({ length: 15 }, (_, i) => (
        <Box
          key={i}
          position={[0, 0.3 + i * 0.21, -2.9 + i * 0.25]}
          size={[1.05, 0.18, 0.29]}
          color={C.wood}
        />
      ))}
    </group>
  )
}

// ARCHITECTURAL GLASS

function Glass({ position, size }) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshPhysicalMaterial
        color={C.glass}
        transparent
        opacity={0.35}
        roughness={0.08}
        metalness={0.15}
        depthWrite={false}
      />
    </mesh>
  )
}

// FINISHED DOUBLE-STOREY VILLA

function Villa() {
  return (
    <group>
      {/* Ground floor exterior */}

      <Box
        position={[0, 1.85, -3.9]}
        size={[10, 3.3, 0.22]}
        color={C.plaster}
      />

      <Box
        position={[-4.9, 1.85, 0]}
        size={[0.22, 3.3, 8]}
        color={C.plaster}
      />

      <Box
        position={[4.9, 1.85, -2.1]}
        size={[0.22, 3.3, 3.8]}
        color={C.plaster}
      />

      {/* Ground floor panoramic windows */}

      <Glass
        position={[1.8, 1.8, 3.85]}
        size={[5.8, 2.8, 0.06]}
      />

      {[-1.1, 0.8, 2.7, 4.7].map((x) => (
        <Box
          key={x}
          position={[x, 1.8, 3.9]}
          size={[0.08, 3, 0.12]}
          color={C.dark}
        />
      ))}

      {/* Timber entrance */}

      {Array.from({ length: 18 }, (_, i) => (
        <Box
          key={i}
          position={[-4.7 + i * 0.18, 1.85, 3.9]}
          size={[0.12, 3.3, 0.18]}
          color={i % 2 ? '#865936' : '#a3754e'}
        />
      ))}

      {/* First floor slab */}

      <Box
        position={[0, 3.55, 0]}
        size={[10.4, 0.3, 8.4]}
        color={C.plaster}
      />

      <group position={[-0.8, 3.75, -0.8]}>
        <Sofa position={[-2, 0, 0.5]} color="#c1a28c" />
        <Bed position={[2, 0, -1]} />
      </group>

      {/* Upper floor rear and side walls */}

      <Box
        position={[-0.8, 5.1, -3.5]}
        size={[8.5, 2.9, 0.25]}
        color={C.plaster}
      />

      <Box
        position={[-4.9, 5.1, -0.7]}
        size={[0.25, 2.9, 5.8]}
        color={C.plaster}
      />

      <Box
        position={[3.4, 5.1, -0.7]}
        size={[0.25, 2.9, 5.8]}
        color={C.plaster}
      />

      <Glass
        position={[-0.8, 5.1, 2.2]}
        size={[8.1, 2.5, 0.06]}
      />

      {[-4.7, -2.7, -0.7, 1.3, 3.3].map((x) => (
        <Box
          key={x}
          position={[x, 5.1, 2.25]}
          size={[0.09, 2.7, 0.12]}
          color={C.dark}
        />
      ))}

      {/* Floating roof */}

      <Box
        position={[-0.8, 6.65, -0.6]}
        size={[9.2, 0.3, 6.5]}
        color="#f2eee6"
      />

      {/* Balcony */}

      <Box
        position={[-0.8, 3.7, 3]}
        size={[8.6, 0.15, 1.5]}
        color="#c4b9a8"
      />

      <Glass
        position={[-0.8, 4.2, 3.75]}
        size={[8.5, 0.95, 0.055]}
      />

      <Box
        position={[-0.8, 4.7, 3.75]}
        size={[8.5, 0.045, 0.065]}
        color={C.dark}
      />

      {/* Warm interior lighting */}

      <pointLight
        position={[1.5, 2.8, 1]}
        color="#ffd6a0"
        intensity={16}
        distance={7}
      />

      <pointLight
        position={[-1, 5.8, 0]}
        color="#ffd4a0"
        intensity={12}
        distance={6}
      />
    </group>
  )
}

// LANDSCAPING

function Tree({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <Cylinder
        position={[0, 0.8, 0]}
        radius={0.09}
        height={1.6}
        color="#71533c"
      />

      {Array.from({ length: 12 }, (_, i) => {
        const a = i * 2.399

        return (
          <mesh
            key={i}
            position={[
              Math.cos(a) * 0.45,
              1.55 + (i % 4) * 0.25,
              Math.sin(a) * 0.45,
            ]}
            castShadow
          >
            <icosahedronGeometry args={[0.52, 2]} />
            <meshStandardMaterial
              color={['#527b3d', '#73964d', '#426638'][i % 3]}
              roughness={1}
            />
          </mesh>
        )
      })}
    </group>
  )
}

function Landscape() {
  return (
    <group>
      <Box
        position={[-3.8, -0.09, 4.8]}
        size={[6.6, 0.15, 2.1]}
        color={C.grass}
      />

      <Box
        position={[-6.1, -0.09, 0]}
        size={[2.4, 0.15, 8]}
        color={C.grass}
      />

      <Tree position={[-6.2, 0, -3.8]} scale={1.2} />
      <Tree position={[-6.2, 0, 3.7]} />
      <Tree position={[6.1, 0, -4.2]} scale={1.3} />

      {/* Pool */}

      <Box
        position={[3.7, 0, 4.8]}
        size={[5, 0.22, 2]}
        color="#ded6c6"
      />

      <mesh position={[3.7, 0.13, 4.8]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.65, 1.65]} />
        <meshPhysicalMaterial
          color="#299ab6"
          roughness={0.13}
          metalness={0.25}
          clearcoat={1}
        />
      </mesh>

      {Array.from({ length: 7 }, (_, i) => (
        <Box
          key={i}
          position={[-4.8 + i * 0.65, 0.02, 4.8]}
          size={[0.48, 0.1, 1.1]}
          color="#ded6c6"
        />
      ))}
    </group>
  )
}

// CONSTRUCTION TIMELINE

function Construction({ reducedMotion }) {
  const root = useRef()
  const foundation = useRef()
  const structure = useRef()
  const bricks = useRef()
  const scaffolding = useRef()
  const interiors = useRef()
  const villa = useRef()
  const landscape = useRef()
  const elapsed = useRef(0)

  useFrame((_, delta) => {
    if (!reducedMotion) elapsed.current += Math.min(delta, 0.1)
    const duration = 47
    const t = reducedMotion ? 15 : elapsed.current % duration
    const progress = (a, b) => THREE.MathUtils.smoothstep(t, a, b)
    const reset = 1 - progress(45.5, 47)

    function reveal(ref, start, end) {
      const p = progress(start, end) * reset
      ref.current.visible = p > 0.001
      ref.current.scale.set(Math.max(reset, 0.001), Math.max(p, 0.001), Math.max(reset, 0.001))
    }

    reveal(foundation, 0, 2)
    reveal(structure, 2, 4)
    reveal(bricks, 4, 8)
    reveal(interiors, 8, 10)
    reveal(villa, 10, 13)
    reveal(landscape, 12, 14)
    scaffolding.current.visible = t > 3 && t < 11
    bricks.current.visible = t > 4 && t < 12

    const explosion = progress(38, 41) * (1 - progress(42, 45))
    foundation.current.position.set(0, -explosion * 0.15, 0)
    structure.current.position.set(0, explosion * 0.9, 0)
    interiors.current.position.set(-explosion * 1.6, explosion * 0.35, 0)
    villa.current.position.set(explosion * 0.6, explosion * 3.2, 0)
    landscape.current.position.set(explosion * 1.3, 0, explosion * 0.8)

    root.current.rotation.y = reducedMotion ? 0.35 : elapsed.current * Math.PI * 2 / 12
  })

  return (
    <group ref={root}>
      <Site />
      <group ref={foundation}><Foundation /></group>
      <group ref={structure}><Structure /></group>
      <group ref={bricks}><Brickwork /></group>
      <group ref={scaffolding}><Scaffolding /></group>
      <group ref={interiors}><Interiors /></group>
      <group ref={villa}><Villa /></group>
      <group ref={landscape}><Landscape /></group>
    </group>
  )
}

// RESPONSIVE CAMERA

function HouseCamera() {
  const camera = useRef()
  const { size } = useThree()

  useLayoutEffect(() => {
    camera.current.position.set(19, 15, 22)
    camera.current.lookAt(0, 2.2, 0)

    camera.current.zoom = Math.min(
      size.width / 25,
      size.height / 21
    )

    camera.current.updateProjectionMatrix()
  }, [size.width, size.height])

  return (
    <OrthographicCamera
      ref={camera}
      makeDefault
      near={0.1}
      far={150}
    />
  )
}

// MAIN SCENE

export default function HouseConstruction() {
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
      }}
    >
      <HouseCamera />

      <ambientLight intensity={0.8} />

      <hemisphereLight
        args={['#e7efff', '#aa9478', 1.6]}
      />

      <directionalLight
        position={[12, 18, 10]}
        intensity={3.2}
        color="#fff1dc"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
        shadow-normalBias={0.03}
      />

      <directionalLight
        position={[-10, 8, -8]}
        intensity={1.2}
        color="#dbe9ff"
      />

      <Construction reducedMotion={reducedMotion} />

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.06, 0]}
        receiveShadow
      >
        <planeGeometry args={[200, 200]} />
        <shadowMaterial opacity={0.18} />
      </mesh>
    </Canvas>
  )
}
