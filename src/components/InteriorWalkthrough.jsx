import { useMemo, useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { journey, duration } from '../data/feelJourney'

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

function Room(){
 const textures=useMemo(()=>Object.fromEntries(['wood','stone','linen','flute'].map(k=>[k,createTexture(k)])),[])
 useEffect(()=>()=>Object.values(textures).forEach(t=>t.dispose()),[textures])
 const B=Block
 return <group>
 <B size={[14,.2,17]} position={[0,-.12,0]} map={textures.stone}/>
 <B size={[14,6,.25]} position={[0,3,-8.4]} color="#d9cbbb"/>
 <B size={[.25,6,17]} position={[7,3,0]} color="#c9b9a4"/>
 <B size={[14,.2,17]} position={[0,6,0]} color="#eee6d8"/>
 <B size={[5,3.5,.25]} position={[-4.5,1.75,5.5]} map={textures.wood}/>
 <B size={[5,3.5,.25]} position={[4.5,1.75,5.5]} map={textures.wood}/>
 <B size={[14,2.5,.25]} position={[0,4.75,5.5]} color="#e1d5c3"/>
 {Array.from({length:7},(_,i)=><B key={i} size={[.13,5.9,.15]} position={[-6.9,3,-7.5+i*2.5]} color="#514638"/>)}
 <B size={[.12,.12,17]} position={[-6.9,5.9,0]} color="#514638"/>
 <B size={[.12,.12,17]} position={[-6.9,.1,0]} color="#514638"/>
 {Array.from({length:36},(_,i)=><B key={i} size={[.16,5.8,.12]} position={[-6.65+Math.sin(i*1.2)*.06,3,-7.8+i*.12]} color={i%2?'#ded3c1':'#eee4d4'}/>)}
 <B size={[8,.025,6]} position={[-2.2,.015,-2.8]} map={textures.linen}/>
 <group position={[-3.8,0,-4.9]}>
 <B size={[4.4,.4,1.45]} position={[0,.32,0]} color="#b9a88f" radius={.16}/>
 {[-1.4,0,1.4].map(x=><group key={x}><B size={[1.36,.28,1.2]} position={[x,.62,.05]} color="#e5d8c3" radius={.12}/><B size={[1.36,.83,.36]} position={[x,1,-.55]} color="#d8c9b3" radius={.15}/></group>)}
 {[-2.1,2.1].map(x=><B key={x} size={[.35,.65,1.45]} position={[x,.72,0]} color="#d8c9b3" radius={.14}/>)}
 {[-1.2,1.3].map(x=><B key={x} size={[.55,.55,.22]} position={[x,1.1,-.28]} color="#947a59" radius={.1}/>)}
 </group>
 <group position={[-2.5,0,-1.8]}>
 <mesh position={[0,.28,0]} castShadow><cylinderGeometry args={[.52,.7,.56,48]}/><meshStandardMaterial map={textures.wood}/></mesh>
 <mesh position={[0,.61,0]} scale={[1.5,1,1]} castShadow receiveShadow><cylinderGeometry args={[.85,.85,.16,64]}/><meshStandardMaterial map={textures.stone}/></mesh>
 <B size={[.48,.06,.34]} position={[-.35,.72,0]} color="#574b3e"/>
 <B size={[.42,.05,.3]} position={[-.35,.78,0]} color="#e6d6bc"/>
 <mesh position={[.35,.92,0]} castShadow><cylinderGeometry args={[.12,.22,.46,32]}/><meshStandardMaterial color="#9c8064" roughness={.9}/></mesh>
 </group>
 <B size={[4.8,3.4,.18]} position={[-3.3,2.2,-8.15]} map={textures.flute}/>
 <B size={[2.5,1.5,.14]} position={[-3.3,2.5,-7.98]} color="#ad9476"/>
 <B size={[2.3,1.3,.15]} position={[-3.3,2.5,-7.88]} color="#e6d9c3"/>
 <B size={[.8,.65,.16]} position={[-3.6,2.55,-7.77]} color="#8b785e"/>
 {Array.from({length:17},(_,i)=><B key={i} size={[1.7,.18,.38]} position={[5,.15+i*.19,2-i*.36]} map={textures.wood}/>)}
 <B size={[4.5,.25,4.5]} position={[4.65,3.35,-5.9]} color="#d6c6b1"/>
 {Array.from({length:16},(_,i)=><B key={i} size={[.035,1,.035]} position={[3.95,.7+i*.19,2-i*.36]} color="#685b49"/>)}
 <mesh position={[3.95,2.15,-.7]} rotation={[.485,0,0]}><boxGeometry args={[.065,.065,6.9]}/><meshStandardMaterial color="#685b49"/></mesh>
 <B size={[3.5,.08,.08]} position={[4.5,4.45,-3.65]} color="#685b49"/>
 {Array.from({length:8},(_,i)=><B key={i} size={[.04,1,.04]} position={[2.8+i*.48,3.95,-3.65]} color="#685b49"/>)}
 {[-2,0,2].map((x,i)=><group key={x}><B size={[.025,1.6+i*.2,.025]} position={[x,5.1-i*.1,-3]} color="#6c5b42"/><mesh position={[x,4.3-i*.2,-3]}><sphereGeometry args={[.3,32,24]}/><meshStandardMaterial color="#fff1d2" emissive="#ffd9a0" emissiveIntensity={.7}/></mesh></group>)}
 <B size={[3.6,.12,1.4]} position={[2.5,.85,-6.5]} map={textures.wood} radius={.05}/>
 {[-1,1].map(x=><B key={x} size={[.2,.8,1]} position={[2.5+x,.4,-6.5]} color="#856d50"/>)}
 {[-1,0,1].map(x=><group key={x}><B size={[.7,.15,.7]} position={[2.5+x,.48,-5.35]} color="#b6a58c" radius={.06}/><B size={[.7,.65,.13]} position={[2.5+x,.85,-5]} color="#b6a58c" radius={.05}/>{[-.25,.25].map(a=><B key={a} size={[.07,.45,.55]} position={[2.5+x+a,.23,-5.35]} color="#80694f"/>)}</group>)}
 <B size={[12,.15,18]} position={[-13,-.1,0]} color="#8b956c"/>
 {[-6,-2,3,7].map(z=><group key={z} position={[-10,0,z]}><mesh position={[0,1.4,0]}><cylinderGeometry args={[.08,.15,2.8,12]}/><meshStandardMaterial color="#77614a"/></mesh>{Array.from({length:9},(_,i)=><mesh key={i} position={[Math.sin(i*2.4)*.7,2.4+i%3*.4,Math.cos(i*2.4)*.7]}><icosahedronGeometry args={[.75,2]}/><meshStandardMaterial color={i%2?'#65764d':'#87916b'}/></mesh>)}</group>)}
 </group>
}
function CameraJourney({clockRef,playing,onChapter,onProgress}){
 const sun=useRef(), ambient=useRef(), warm=useRef(), last=useRef(-1)
 const path=useMemo(()=>new THREE.CatmullRomCurve3(journey.map(j=>new THREE.Vector3(...j.camera))),[])
 const targets=useMemo(()=>new THREE.CatmullRomCurve3(journey.map(j=>new THREE.Vector3(...j.target))),[])
 useFrame(({camera},delta)=>{
 if(playing) clockRef.current=(clockRef.current+Math.min(delta,.1))%duration
 const t=clockRef.current, u=Math.min(t/30,1), chapter=Math.min(5,Math.floor(t/6))
 camera.position.copy(path.getPoint(u));camera.lookAt(targets.getPoint(u))
 const dusk=THREE.MathUtils.smoothstep(t,19,30)
 sun.current.intensity=3.5-2.6*dusk;ambient.current.intensity=.9-.45*dusk;warm.current.intensity=12+30*dusk
 if(last.current!==chapter){last.current=chapter;onChapter(chapter)}
 onProgress(t/duration,playing ? Math.min(1,t/.8,(duration-t)/.8) : 1)
 })
 return <><ambientLight ref={ambient} intensity={.9}/><hemisphereLight args={['#f6e9d4','#8b775f',.7]}/><directionalLight ref={sun} position={[-9,7,3]} color="#fff0d7" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-camera-left={-12} shadow-camera-right={12} shadow-camera-top={12} shadow-camera-bottom={-12}/><pointLight ref={warm} position={[0,4,-3]} color="#ffd3a0" distance={14}/></>
}
export default function InteriorWalkthrough(props){return <Canvas shadows dpr={[1,1.5]} camera={{position:[0,1.65,7.5],fov:65,near:.05,far:80}} gl={{antialias:true,toneMapping:THREE.ACESFilmicToneMapping}}><color attach="background" args={['#d8d5c9']}/><Room/><CameraJourney {...props}/></Canvas>}
