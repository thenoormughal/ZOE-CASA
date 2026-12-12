import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

function Block({size, position, color, radius=0.03}) {
  return <RoundedBox args={size} position={position} radius={radius} smoothness={3} castShadow receiveShadow><meshStandardMaterial color={color} roughness={0.75}/></RoundedBox>
}
function Door({reducedMotion}) {
  const pivot=useRef(null)
  const root=useRef(null)
  const elapsed=useRef(0)
  useFrame(({camera},delta)=>{
    elapsed.current += Math.min(delta,.1)
    const t=elapsed.current%14
    const open=reducedMotion?1:t<2?0:t<5?THREE.MathUtils.smoothstep(t,2,5):t<11?1:1-THREE.MathUtils.smoothstep(t,11,14)
    if(pivot.current) pivot.current.rotation.y=open*1.95
    if(root.current) root.current.position.y=reducedMotion?0:Math.sin(elapsed.current*0.45)*0.035
    const zoom = reducedMotion ? 0 : THREE.MathUtils.smoothstep(t,5,7.5)*(1-THREE.MathUtils.smoothstep(t,9,11))
    camera.position.set(0,2.05,8.5-zoom*2.0)
    camera.lookAt(0,1.85-zoom*.35,-.45-zoom*.65)
  })
  return <group ref={root}>
    <Block size={[3.8,.18,3.8]} position={[0,-.1,-1.5]} color="#aa9a83"/>
    <Block size={[3.8,3.9,.18]} position={[0,1.95,-3.3]} color="#d8cdbb"/>
    <Block size={[.18,3.9,2.8]} position={[-1.85,1.95,-1.9]} color="#c5b49d"/>
    <Block size={[.18,3.9,2.8]} position={[1.85,1.95,-1.9]} color="#ded4c4"/>
    <Block size={[1.65,1.55,.08]} position={[0,2.6,-3.18]} color="#a2b4ac"/>
    <Block size={[.045,1.55,.09]} position={[0,2.6,-3.11]} color="#eee3d0"/>
    <Block size={[1.65,.045,.09]} position={[0,2.6,-3.11]} color="#eee3d0"/>
    <Block size={[2.5,.35,.9]} position={[0,.3,-2.5]} color="#b5a48e" radius={.1}/>
    <Block size={[2.35,.25,.8]} position={[0,.57,-2.48]} color="#e4d8c4" radius={.1}/>
    <Block size={[2.4,.7,.22]} position={[0,.87,-2.85]} color="#d1c0a8" radius={.08}/>
    {[-1.15,1.15].map(x=><Block key={x} size={[.22,.55,.95]} position={[x,.65,-2.5]} color="#c3b098" radius={.08}/>)}
    {[-.7,.7].map(x=><Block key={x} size={[.42,.42,.17]} position={[x,.9,-2.65]} color={x<0?'#a18a6d':'#87917d'} radius={.08}/>)}
    <mesh position={[0,.48,-1.35]} castShadow><cylinderGeometry args={[.55,.55,.09,48]}/><meshStandardMaterial color="#e5dbca"/></mesh>
    <mesh position={[0,.23,-1.35]}><cylinderGeometry args={[.17,.27,.45,32]}/><meshStandardMaterial color="#8f7454"/></mesh>
    <mesh position={[0,.025,-1.6]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[1.25,64]}/><meshStandardMaterial color="#e6ddce"/></mesh>
    <Block size={[.025,.6,.025]} position={[0,3.55,-1.8]} color="#766047"/>
    <mesh position={[0,3.12,-1.8]}><cylinderGeometry args={[.12,.36,.3,48]}/><meshStandardMaterial color="#aa9069" metalness={.4} roughness={.4}/></mesh>
    <mesh position={[0,2.96,-1.8]}><cylinderGeometry args={[.32,.32,.025,48]}/><meshStandardMaterial color="#ffe2a9" emissive="#ffcf86" emissiveIntensity={2}/></mesh>
    <pointLight position={[0,2.85,-1.8]} color="#ffd49b" intensity={12} distance={6}/>
    <Block size={[.22,2.55,.35]} position={[-1.15,1.275,.35]} color="#b7a58d"/>
    <Block size={[.22,2.55,.35]} position={[1.15,1.275,.35]} color="#b7a58d"/>
    <mesh position={[0,2.55,.35]}><torusGeometry args={[1.15,.12,16,64,Math.PI]}/><meshStandardMaterial color="#b7a58d"/></mesh>
    <group ref={pivot} position={[-1.03,0,.53]} rotation={[0,reducedMotion?1.95:0,0]}>
      <mesh position={[1.03,0,0]} castShadow><extrudeGeometry args={[doorShape,{depth:.09,bevelEnabled:false}]}/><meshStandardMaterial color="#a58a68" roughness={.8}/></mesh>
      {Array.from({length:15},(_,i)=>{const x=.07+i*.137;const h=2.55+Math.sqrt(Math.max(0,1.03**2-(x-1.03)**2));return <Block key={i} size={[.012,h-.08,.012]} position={[x,h/2,.1]} color="#8d7355" radius={.003}/>})}
      <Block size={[.045,.28,.07]} position={[1.85,1.35,.15]} color="#544638"/>
    </group>
  </group>
}
const doorShape=new THREE.Shape();doorShape.moveTo(-1.03,0);doorShape.lineTo(1.03,0);doorShape.lineTo(1.03,2.55);doorShape.absarc(0,2.55,1.03,0,Math.PI,false);doorShape.lineTo(-1.03,0)
export default function CreateDoorway({reducedMotion=false, active=true}) {
  return <Canvas shadows dpr={[1,1.5]} camera={{position:[0,2.05,8.5],fov:40}} onCreated={({camera})=>camera.lookAt(0,1.85,-.45)} frameloop={reducedMotion || !active?'demand':'always'}>
    <ambientLight intensity={1.5}/><directionalLight position={[4,7,6]} intensity={2.4} castShadow/><directionalLight position={[-4,3,2]} intensity={.7}/><Door reducedMotion={reducedMotion}/>
  </Canvas>
}
