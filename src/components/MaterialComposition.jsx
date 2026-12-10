
import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  OrthographicCamera,
  ContactShadows,
  RoundedBox,
} from '@react-three/drei'
import * as THREE from 'three'

// ========================================
// MATERIAL TEXTURE GENERATOR
// ========================================

function createTexture(type) {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512

  const ctx = canvas.getContext('2d')
  let seed = 42

  function random() {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }

  function background(color) {
    ctx.fillStyle = color
    ctx.fillRect(0, 0, 512, 512)
  }

  // Natural wood and veneer

  if (type === 'wood' || type === 'veneer') {
    background('#ac8a65')

    for (let i = 0; i < 900; i++) {
      const x = random() * 512

      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.bezierCurveTo(
        x + random() * 25,
        170,
        x - random() * 20,
        350,
        x + random() * 12,
        512
      )

      ctx.strokeStyle =
        `rgba(75, 43, 22, ${random() * 0.35})`

      ctx.lineWidth = random() * 2 + 0.2
      ctx.stroke()
    }

    if (type === 'wood') {
      for (let x = 0; x < 512; x += 85) {
        ctx.fillStyle = '#72563d'
        ctx.fillRect(x, 0, 2, 512)
      }

      for (let x = 0; x < 512; x += 85) {
        for (let y = x % 170; y < 512; y += 170) {
          ctx.fillRect(x, y, 85, 2)
        }
      }
    }
  }

  // Porcelain tiles

  else if (type === 'tile') {
    background('#d0ccc3')

    for (let i = 0; i < 16; i++) {
      const x = (i % 4) * 128
      const y = Math.floor(i / 4) * 128

      ctx.fillStyle =
        `rgba(100, 95, 85, ${random() * 0.08})`

      ctx.fillRect(x, y, 128, 128)
    }

    ctx.fillStyle = '#eeeae2'

    for (let i = 0; i <= 512; i += 128) {
      ctx.fillRect(i, 0, 5, 512)
      ctx.fillRect(0, i, 512, 5)
    }
  }

  // Natural marble

  else if (type === 'marble') {
    background('#eeeae2')

    for (let i = 0; i < 35; i++) {
      const y = random() * 650 - 70

      ctx.beginPath()
      ctx.moveTo(-30, y)

      ctx.bezierCurveTo(
        130,
        y - 170,
        300,
        y + 130,
        550,
        y - 150
      )

      ctx.strokeStyle =
        `rgba(115, 108, 98, ${random() * 0.25})`

      ctx.lineWidth = random() * 5 + 0.4
      ctx.stroke()
    }

    for (let i = 0; i < 12; i++) {
      const x = random() * 512
      const y = random() * 512

      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + 40, y - 55)
      ctx.lineTo(x + 100, y - 80)

      ctx.strokeStyle = '#91877b55'
      ctx.lineWidth = 1
      ctx.stroke()
    }
  }

  // Travertine stone

  else if (type === 'stone') {
    background('#c6b79e')

    for (let i = 0; i < 4500; i++) {
      ctx.beginPath()

      ctx.ellipse(
        random() * 512,
        random() * 512,
        random() * 7 + 0.5,
        random() * 1.8 + 0.3,
        random() * 0.2,
        0,
        Math.PI * 2
      )

      ctx.fillStyle =
        `rgba(92, 75, 55, ${random() * 0.25})`

      ctx.fill()
    }
  }

  // Engineered quartz

  else if (type === 'quartz') {
    background('#e2dfd6')

    for (let i = 0; i < 7000; i++) {
      ctx.fillStyle =
        `rgba(100, 96, 88, ${random() * 0.2})`

      ctx.fillRect(
        random() * 512,
        random() * 512,
        random() * 2,
        random() * 2
      )
    }
  }

  // Fluted timber

  else if (type === 'flute') {
    background('#a88a66')

    for (let i = 0; i < 512; i += 32) {
      const gradient = ctx.createLinearGradient(
        i, 0, i + 32, 0
      )

      gradient.addColorStop(0, '#6f563e')
      gradient.addColorStop(0.3, '#c0a17d')
      gradient.addColorStop(0.7, '#a88a66')
      gradient.addColorStop(1, '#72583f')

      ctx.fillStyle = gradient
      ctx.fillRect(i, 0, 32, 512)
    }
  }

  // Textile weave

  else if (type === 'linen' || type === 'fabric') {
    background(
      type === 'linen' ? '#c8baa4' : '#92988c'
    )

    for (let i = 0; i < 512; i += 4) {
      ctx.fillStyle = '#ffffff25'
      ctx.fillRect(i, 0, 1, 512)

      ctx.fillStyle = '#3e392e35'
      ctx.fillRect(0, i, 512, 1)
    }

    for (let i = 0; i < 9000; i++) {
      ctx.fillStyle =
        `rgba(70, 60, 45, ${random() * 0.1})`

      ctx.fillRect(
        random() * 512,
        random() * 512,
        2,
        1
      )
    }
  }

  else if (type === 'warm') {
    background('#ffd08a')
  }

  else if (type === 'cool') {
    background('#edf2ff')
  }

  else {
    background('#d3cec4')
  }

  const texture = new THREE.CanvasTexture(canvas)

  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8

  return texture
}

// ========================================
// TEXTURE SWATCH
// ========================================

export function MaterialSwatch({ type }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const texture = createTexture(type)
    const canvas = canvasRef.current

    if (canvas) {
      const ctx = canvas.getContext('2d')

      ctx.drawImage(
        texture.image,
        0,
        0,
        canvas.width,
        canvas.height
      )
    }

    texture.dispose()
  }, [type])

  return (
    <canvas
      ref={canvasRef}
      width={256}
      height={160}
      className="material-swatch-canvas"
      aria-hidden="true"
    />
  )
}

// ========================================
// ARCHITECTURAL BOX
// ========================================

function Block({
  size,
  position,
  color = '#d2c8b8',
  map = null,
  roughness = 0.8,
  metalness = 0,
  radius = 0,
}) {
  const material = (
    <meshStandardMaterial
      color={map ? '#ffffff' : color}
      map={map}
      roughness={roughness}
      metalness={metalness}
    />
  )

  if (radius > 0) {
    return (
      <RoundedBox
        args={size}
        position={position}
        radius={radius}
        smoothness={3}
        castShadow
        receiveShadow
      >
        {material}
      </RoundedBox>
    )
  }

  return (
    <mesh
      position={position}
      castShadow
      receiveShadow
    >
      <boxGeometry args={size} />
      {material}
    </mesh>
  )
}

// ========================================
// ARCHITECTURAL ROOM
// ========================================

function InteriorRoom({ option }) {

  const texture = useMemo(
    () => createTexture(option.texture),
    [option.texture]
  )

  useEffect(() => {
    return () => texture.dispose()
  }, [texture])

  const floorMap =
    option.surface === 'floor' ? texture : null

  const wallMap =
    option.surface === 'wall' ? texture : null

  const counterMap =
    option.surface === 'counter' ? texture : null

  const fabricMap =
    option.surface === 'fabric' ? texture : null

  const cabinetMap =
    option.surface === 'cabinet' ? texture : null

  const lightColor =
    option.texture === 'cool' ? '#edf2ff' : '#ffd08a'

  return (
    <group>

      {/* Foundation */}

      <Block
        size={[6.4, 0.24, 5.4]}
        position={[0, -0.12, 0]}
        color="#aaa092"
      />

      {/* Floor finish */}

      <Block
        size={[6.3, 0.08, 5.3]}
        position={[0, 0.04, 0]}
        color="#c6b9a5"
        map={floorMap}
      />

      {/* Back wall */}

      <Block
        size={[6.4, 3.8, 0.18]}
        position={[0, 1.9, -2.6]}
        color="#ded7ca"
        map={wallMap}
      />

      {/* Side wall */}

      <Block
        size={[0.18, 3.8, 5.4]}
        position={[-3.1, 1.9, 0]}
        color="#cfc5b5"
      />

      {/* Actual fluted wall geometry */}

      {option.texture === 'flute' &&
        Array.from({ length: 34 }, (_, i) => (
          <Block
            key={i}
            size={[0.09, 3.55, 0.11]}
            position={[
              -2.95 + i * 0.177,
              1.85,
              -2.45,
            ]}
            color="#a98a66"
          />
        ))}

      {/* Skirting */}

      <Block
        size={[6.15, 0.12, 0.08]}
        position={[0, 0.13, -2.46]}
        color="#a89a85"
      />

      <Block
        size={[0.08, 0.12, 5.1]}
        position={[-2.96, 0.13, 0]}
        color="#a89a85"
      />

      {/* Architectural window */}

      <Block
        size={[2.2, 1.65, 0.08]}
        position={[1.65, 2.4, -2.47]}
        color="#797d73"
      />

      <Block
        size={[2.04, 1.49, 0.09]}
        position={[1.65, 2.4, -2.4]}
        color="#b5c8c4"
        roughness={0.2}
      />

      <Block
        size={[0.06, 1.5, 0.12]}
        position={[1.65, 2.4, -2.33]}
        color="#777b72"
      />

      <Block
        size={[2.05, 0.06, 0.12]}
        position={[1.65, 2.4, -2.33]}
        color="#777b72"
      />

      {/* Window sill */}

      <Block
        size={[2.4, 0.09, 0.28]}
        position={[1.65, 1.55, -2.32]}
        color="#d8d1c4"
      />

      {option.surface === 'counter' ? (
        <group>
          <Block size={[5.5, 1, 1]} position={[0, .58, -1.85]} color="#a58b70" />
          <Block size={[5.65,.14,1.15]} position={[0,1.15,-1.85]} map={counterMap} roughness={.3} />
          {Array.from({length:6},(_,i)=><group key={i}>
            <Block size={[.86,.86,.06]} position={[-2.3+i*.92,.6,-1.31]} color="#b49a7e" />
            <Block size={[.3,.035,.07]} position={[-2.3+i*.92,.9,-1.25]} color="#6b5944" metalness={.6} />
          </group>)}
          <Block size={[3.1,1,1.5]} position={[.4,.58,.65]} color="#9c8065" />
          <Block size={[3.25,.16,1.65]} position={[.4,1.16,.65]} map={counterMap} roughness={.25} />
          <Block size={[.65,.025,.48]} position={[-.4,1.25,.65]} color="#454747" metalness={.5} />
          <Block size={[.035,.35,.035]} position={[-.4,1.42,.35]} color="#82765e" metalness={.8} />
          <Block size={[.035,.035,.25]} position={[-.4,1.58,.46]} color="#82765e" metalness={.8} />
        </group>
      ) : option.surface === 'fabric' ? (
        <group>
          <Block size={[3.1,.4,3.4]} position={[.4,.3,.15]} color="#a39380" radius={.08} />
          <Block size={[3,.32,3.3]} position={[.4,.65,.15]} color="#e9e2d6" radius={.1} />
          <Block size={[3.2,1.45,.25]} position={[.4,1,-1.55]} map={fabricMap} radius={.08} />
          <Block size={[3.05,.16,2.15]} position={[.4,.89,.65]} map={fabricMap} radius={.06} />
          {[-.35,1.15].map(x=><Block key={x} size={[1.15,.25,.7]} position={[x,.91,-.95]} color="#f0e9dc" radius={.1} />)}
          <Block size={[.75,.65,.75]} position={[-1.75,.4,-1.2]} color="#9c8061" />
        </group>
      ) : option.surface === 'cabinet' ? (
        <group>
          <Block size={[4.9,3.2,.75]} position={[-.35,1.68,-2.08]} color="#9c8061" />
          {Array.from({length:5},(_,i)=><group key={i}>
            <Block size={[.93,3.05,.08]} position={[-2.29+i*.97,1.68,-1.65]} map={cabinetMap} />
            <Block size={[.035,.55,.07]} position={[-1.95+i*.97,1.55,-1.58]} color="#766047" metalness={.7} />
          </group>)}
          <Block size={[2.1,.45,.85]} position={[.5,.42,1]} color="#b9aa95" radius={.08} />
        </group>
      ) : option.surface === 'wall' ? (
        <group>
          <Block size={[3.5,1.1,1.1]} position={[0,.65,.65]} color="#a68d70" />
          <Block size={[3.65,.14,1.25]} position={[0,1.27,.65]} color="#e3dbce" roughness={.3} />
          <Block size={[3.3,.65,.06]} position={[0,.72,1.24]} color="#c4b49e" />
          <Block size={[.6,.05,.4]} position={[.5,1.36,.6]} color="#514b43" />
        </group>
      ) : (
        <group>
      {/* Cabinetry */}

      <Block
        size={[2.7, 0.9, 0.95]}
        position={[-1.35, 0.52, -1.75]}
        color="#9d8061"
        map={cabinetMap}
      />

      {/* Cabinet door panels */}

      {Array.from({ length: 3 }, (_, i) => (
        <group key={i}>
          <Block
            size={[0.85, 0.78, 0.07]}
            position={[
              -2.24 + i * 0.89,
              0.54,
              -1.23,
            ]}
            color="#a78a68"
            map={cabinetMap}
          />

          <Block
            size={[0.27, 0.025, 0.06]}
            position={[
              -2.24 + i * 0.89,
              0.79,
              -1.17,
            ]}
            color="#746044"
            metalness={0.65}
          />
        </group>
      ))}

      {/* Countertop */}

      <Block
        size={[2.85, 0.13, 1.08]}
        position={[-1.35, 1.04, -1.75]}
        color="#ded6c9"
        map={counterMap}
        roughness={0.35}
      />

      {/* Countertop decorative vase */}

      <mesh position={[-2.15, 1.29, -1.8]}>
        <cylinderGeometry
          args={[0.11, 0.18, 0.42, 32]}
        />
        <meshStandardMaterial
          color="#81725d"
          roughness={0.9}
        />
      </mesh>

      {/* Sofa base */}

      <Block
        size={[2.45, 0.35, 1.1]}
        position={[1.1, 0.36, 1.1]}
        color="#a89b86"
        radius={0.06}
      />

      {/* Sofa seat cushions */}

      {Array.from({ length: 2 }, (_, i) => (
        <Block
          key={i}
          size={[1.02, 0.24, 0.88]}
          position={[0.56 + i * 1.08, 0.63, 1.05]}
          color="#c5b9a6"
          map={fabricMap}
          radius={0.08}
        />
      ))}

      {/* Sofa back */}

      <Block
        size={[2.3, 0.75, 0.24]}
        position={[1.1, 0.94, 1.55]}
        color="#b6a991"
        map={fabricMap}
        radius={0.07}
      />

      {/* Sofa arms */}

      {[-0.12, 2.32].map((x) => (
        <Block
          key={x}
          size={[0.24, 0.55, 1.12]}
          position={[x, 0.65, 1.1]}
          color="#b6a991"
          map={fabricMap}
          radius={0.06}
        />
      ))}

      {/* Coffee table */}

      <mesh position={[0.8, 0.54, -0.3]}>
        <cylinderGeometry args={[0.68, 0.68, 0.1, 48]} />
        <meshStandardMaterial
          color={counterMap ? '#ffffff' : '#c1b49e'}
          map={counterMap}
          roughness={0.45}
        />
      </mesh>

      <mesh position={[0.8, 0.28, -0.3]}>
        <cylinderGeometry args={[0.22, 0.35, 0.5, 32]} />
        <meshStandardMaterial color="#8f7657" />
      </mesh>

        </group>
      )}
      {/* Pendant lighting */}

      <Block
        size={[0.025, 0.65, 0.025]}
        position={[0, 3.45, -0.2]}
        color="#76654e"
      />

      <mesh position={[0, 2.98, -0.2]}>
        <cylinderGeometry
          args={[0.13, 0.43, 0.35, 40]}
        />
        <meshStandardMaterial
          color="#b29a72"
          metalness={0.65}
          roughness={0.3}
        />
      </mesh>

      <mesh position={[0, 2.79, -0.2]}>
        <cylinderGeometry
          args={[0.38, 0.38, 0.035, 40]}
        />
        <meshStandardMaterial
          color={lightColor}
          emissive={lightColor}
          emissiveIntensity={1.5}
        />
      </mesh>

      <pointLight
        position={[0, 2.6, -0.2]}
        color={lightColor}
        intensity={
          option.surface === 'light' ? 16 : 5
        }
        distance={8}
        decay={2}
      />

      {/* Decorative wall artwork */}

      <Block
        size={[0.08, 1.1, 0.8]}
        position={[-2.96, 2.2, -0.3]}
        color="#8b7559"
      />

      <Block
        size={[0.09, 0.95, 0.65]}
        position={[-2.9, 2.2, -0.3]}
        color="#e6ded0"
      />

      <Block
        size={[0.1, 0.45, 0.22]}
        position={[-2.84, 2.25, -0.3]}
        color="#b3a087"
      />

    </group>
  )
}

const targets = {
  floor: [0, .08, 1.8], wall: [-1.5, 2.2, -2.48],
  counter: [.4, 1.25, .65], light: [0, 2.79, -.2],
  fabric: [.4, .98, .65], cabinet: [-.35, 1.7, -1.6],
}

function MaterialCamera({ option, elapsedRef, reducedMotion }) {
  const cameraRef = useRef(null)
  const { size, invalidate } = useThree()
  const target = useMemo(() => new THREE.Vector3(), [])
  const update = () => {
    const camera = cameraRef.current
    if (!camera) return
    const t = reducedMotion ? 0 : elapsedRef.current
    const ease = x => { const v = Math.max(0, Math.min(1,x)); return v*v*(3-2*v) }
    const focus = ease((t-3)/3) * (1-ease((t-10)/2))
    const point = targets[option.surface] || [0,1.35,0]
    target.set(0,1.35,0).lerp(new THREE.Vector3(...point),focus)
    camera.position.set(10,8,12).add(target).sub(new THREE.Vector3(0,1.35,0))
    camera.lookAt(target)
    camera.zoom = Math.min(size.width/9.5,size.height/7.5)*(1+focus*.85)
    camera.updateProjectionMatrix()
  }
  useFrame(update)
  useEffect(() => { invalidate() }, [size.width,size.height,invalidate])
  return <OrthographicCamera ref={cameraRef} makeDefault near={.1} far={100} />
}

export default function MaterialComposition({ option, elapsedRef, reducedMotion=false }) {
  return <Canvas shadows dpr={[1,1.5]} frameloop={reducedMotion?'demand':'always'} gl={{antialias:true,alpha:true}}>
    <MaterialCamera option={option} elapsedRef={elapsedRef} reducedMotion={reducedMotion} />
    <ambientLight intensity={option.surface==='light'?.45:1.2} />
    <directionalLight position={[5,9,6]} intensity={option.surface==='light'?.7:2.2} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
    <directionalLight position={[-5,5,-3]} intensity={.5} />
    <InteriorRoom option={option} />
    <ContactShadows position={[0,-.26,0]} opacity={.3} scale={12} blur={2.5} far={5} resolution={128} frames={1} />
  </Canvas>
}
