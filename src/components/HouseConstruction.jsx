import { useRef, useLayoutEffect, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrthographicCamera, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

const C = {
  concrete: '#c4c4c4',
  brick: '#b5b5b5',
  plaster: '#eeeeee',
  wood: '#a6a6a6',
  dark: '#353535',
  grass: '#74816a',
  glass: '#b2b2b2',
  soil: '#d4d3cf',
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
        color="#deddd8"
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
          color="#b4b4b4"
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
          color="#bfbfbf"
        />
      ))}

      {[-3.8, 0, 3.8].map((z) => (
        <Box
          key={z}
          position={[0, 0.25, z]}
          size={[10, 0.4, 0.4]}
          color="#bfbfbf"
        />
      ))}

      {Array.from({ length: 22 }, (_, i) => (
        <Cylinder
          key={i}
          position={[-4.8 + i * 0.45, 0.48, 0]}
          radius={0.018}
          height={7.7}
          rotation={[Math.PI / 2, 0, 0]}
          color="#585858"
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
                  color="#525252"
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

// DETAILED FURNITURE

function Sofa({ position, color = '#707070' }) {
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
          <meshStandardMaterial color="#a8a8a8" />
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
        <meshStandardMaterial color="#e9e9e9" />
      </RoundedBox>

      <RoundedBox
        args={[1.9, 1, 0.18]}
        radius={0.08}
        position={[0, 0.65, -1.1]}
      >
        <meshStandardMaterial color="#a4a4a4" />
      </RoundedBox>

      {[-0.43, 0.43].map((x) => (
        <RoundedBox
          key={x}
          args={[0.7, 0.17, 0.45]}
          radius={0.08}
          position={[x, 0.76, -0.72]}
        >
          <meshStandardMaterial color="#f8f8f8" />
        </RoundedBox>
      ))}

      <RoundedBox
        args={[1.77, 0.12, 1.2]}
        radius={0.05}
        position={[0, 0.74, 0.42]}
      >
        <meshStandardMaterial color="#6f6f6f" />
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
        color="#d5d5d5"
      />

      <Sofa position={[-2.7, 0.3, 1.5]} />

      <Cylinder
        position={[-2.7, 0.65, 2.8]}
        radius={0.65}
        height={0.12}
        color="#ececec"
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
            color="#ebebeb"
          />
        </group>
      ))}

      {/* Kitchen island */}

      <Box
        position={[2.6, 0.75, 2.8]}
        size={[2.4, 0.9, 0.85]}
        color="#deddd8"
      />

      <Box
        position={[2.6, 1.23, 2.8]}
        size={[2.6, 0.1, 1]}
        color="#ededed"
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
          color={i % 2 ? '#606060' : '#7c7c7c'}
        />
      ))}

      {/* First floor slab */}

      <Box
        position={[0, 3.55, 0]}
        size={[10.4, 0.3, 8.4]}
        color={C.plaster}
      />

      <group position={[-0.8, 3.75, -0.8]}>
        <Sofa position={[-2, 0, 0.5]} color="#a7a7a7" />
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
        color="#eeeeee"
      />

      {/* Balcony */}

      <Box
        position={[-0.8, 3.7, 3]}
        size={[8.6, 0.15, 1.5]}
        color="#bababa"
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
        color="#ffffff"
        intensity={5}
        distance={7}
      />

      <pointLight
        position={[-1, 5.8, 0]}
        color="#ffffff"
        intensity={4}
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
        color="#d7d7d7"
      />

      <mesh position={[3.7, 0.13, 4.8]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.65, 1.65]} />
        <meshPhysicalMaterial
          color="#848484"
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
          color="#d7d7d7"
        />
      ))}
    </group>
  )
}

function DraftGuides({ guideRef }) {
  const geometry = useMemo(() => {
    const points = []
    const line = (a,b) => points.push(...a,...b)
    for (const x of [-5,0,5]) line([x,-0.12,-6.8],[x,-0.12,6.8])
    for (const z of [-4,0,4]) line([-8,-0.12,z],[8,-0.12,z])
    for (const x of [-5,5]) for (const z of [-4,4]) {
      line([x,-0.12,z],[x,7.2,z])
      line([x-0.22,7.2,z],[x+0.22,7.2,z])
    }
    return new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(points,3))
  }, [])
  return <lineSegments ref={guideRef} geometry={geometry}><lineBasicMaterial color="#77716a" transparent opacity={0} depthWrite={false}/></lineSegments>
}

// One complete 3D house, drawn first and then rendered in place.
function Construction({ reducedMotion }) {
  const root = useRef()
  const elapsed = useRef(0)
  const guides = useRef()
  const records = useRef([])
  const blend = useMemo(() => ({ value: 0 }), [])

  useLayoutEffect(() => {
    const meshes = []
    root.current.updateMatrixWorld(true)
    root.current.traverse(obj => { if (obj.isMesh) meshes.push(obj) })
    const items = meshes.map(mesh => {
      const material = mesh.material.clone()
      const original = mesh.material
      const center = mesh.getWorldPosition(new THREE.Vector3())
      const glass = material.transparent
      material.onBeforeCompile = shader => {
        shader.uniforms.uSolid = blend
        shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uSolid;').replace('#include <dithering_fragment>', `
          float luminance = dot(gl_FragColor.rgb, vec3(0.299,0.587,0.114));
          vec2 p = gl_FragCoord.xy;
          float grain = fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);
          float hatch = smoothstep(0.15,0.75,sin((p.x+p.y)*0.82+grain*1.1));
          float crossHatch = smoothstep(0.38,0.85,sin((p.x-p.y)*0.65+grain*0.8));
          float darkness = clamp(1.0-luminance,0.26,0.95);
          vec3 paper = vec3(0.955,0.95,0.935) - hatch*darkness*0.48 - crossHatch*darkness*0.29 - grain*0.065;
          gl_FragColor.rgb = mix(paper,gl_FragColor.rgb,uSolid);
          #include <dithering_fragment>
        `)
      }
      material.customProgramCacheKey = () => 'zoe-graphite-transition-v2'
      mesh.material = material
      const geometry = new THREE.EdgesGeometry(mesh.geometry, 22)
      const lineMaterial = new THREE.LineBasicMaterial({color: '#211f1c', transparent: true, opacity: 0.9, depthWrite: false})
      const lines = new THREE.LineSegments(geometry, lineMaterial)
      mesh.add(lines)
      // A second, subtly displaced graphite stroke follows the same 3D edges.
      const echoGeometry = geometry.clone()
      const pos = echoGeometry.attributes.position
      for (let i = 0; i < pos.count; i++) {
        const jitter = Math.sin(i * 19.37) * 0.009
        pos.setXYZ(i, pos.getX(i) + jitter, pos.getY(i) + Math.cos(i * 7.13) * 0.008, pos.getZ(i) + jitter)
      }
      pos.needsUpdate = true
      const echoMaterial = new THREE.LineBasicMaterial({color: '#514c46', transparent: true, opacity: 0.65, depthWrite: false})
      const echo = new THREE.LineSegments(echoGeometry, echoMaterial)
      mesh.add(echo)
      return {mesh, original, material, geometry, lineMaterial, lines, echo, echoGeometry, echoMaterial, center, glass, count: geometry.attributes.position.count}
    }).sort((a,b) => a.center.y-b.center.y || a.center.x-b.center.x)
    records.current = items
    return () => {
      items.forEach(({mesh,original,material,geometry,lineMaterial,lines,echo,echoGeometry,echoMaterial}) => {
        mesh.remove(lines); mesh.remove(echo); echoGeometry.dispose(); echoMaterial.dispose(); mesh.material = original; material.dispose(); geometry.dispose(); lineMaterial.dispose()
      })
      records.current = []
    }
  }, [blend])

  useFrame((_, delta) => {
    if (!reducedMotion) elapsed.current += Math.min(delta, 0.1)
    const t = reducedMotion ? 24 : elapsed.current % 38
    const smooth = (a,b) => THREE.MathUtils.smoothstep(t,a,b)
    const solid = smooth(20,24)
    const fade = 1-smooth(36,38)
    blend.value = solid
    if (guides.current) guides.current.material.opacity = 0.27 * smooth(0, 2) * (1-solid) * fade
    const items = records.current
    items.forEach((item,i) => {
      const start = 0.2 + 5.5*i/Math.max(1,items.length-1)
      const p = THREE.MathUtils.smoothstep(t,start,start+1.3)
      item.mesh.visible = p > 0.001 && fade > 0.001
      item.geometry.setDrawRange(0,Math.floor(item.count*p/2)*2)
      item.lineMaterial.opacity = (1-0.82*solid)*fade
      item.echoGeometry.setDrawRange(0,Math.floor(item.count*p/2)*2)
      item.echoMaterial.opacity = 0.68*(1-solid)*fade
      const fill = THREE.MathUtils.smoothstep(p,0.35,1)
      item.material.transparent = item.glass || fade < 0.999 || fill < 0.999
      item.material.opacity = (item.glass ? 0.35 : 1)*fade*fill
    })
    const sketchTurn = THREE.MathUtils.clamp((t - 8) / 12, 0, 1)
    const solidTurn = THREE.MathUtils.clamp((t - 24) / 12, 0, 1)
    root.current.rotation.y = 0.35 + (sketchTurn + solidTurn) * Math.PI * 2
  })

  return (
    <group ref={root}>
      <Site />
      <Foundation />
      <Structure />
      <Interiors />
      <Villa />
      <Landscape />
      <DraftGuides guideRef={guides} />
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
        args={['#ffffff', '#b8b8b8', 1.1]}
      />

      <directionalLight
        position={[12, 18, 10]}
        intensity={2.4}
        color="#f2f2f2"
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
        color="#e8e8e8"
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
