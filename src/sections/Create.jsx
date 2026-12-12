import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import CreateDoorway from '../components/CreateDoorway'
import '../styles/create.css'

const onboardingUrl = '' // Paste the published onboarding form URL here.
const whatsapp = 'https://wa.me/923023815581?text=Hello%20Zoe%20Casa%2C%20I%20would%20like%20to%20discuss%20a%20project.'
export default function Create() {
  const section=useRef(null)
  const [visible,setVisible]=useState(false)
  const [reduced,setReduced]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(()=>{
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{rootMargin:'150px'})
    if(section.current) observer.observe(section.current)
    const media=window.matchMedia('(prefers-reduced-motion: reduce)')
    const update=()=>setReduced(media.matches)
    media.addEventListener('change',update)
    return ()=>{observer.disconnect();media.removeEventListener('change',update)}
  },[])
  return <section id="create" ref={section} className="create-section">
    <div className="create-meta"><span>04 / THE BEGINNING</span><span>ZOE CASA — KARACHI</span></div>
    <h2 className="create-title">Create.</h2>
    <p className="create-tag">EVERY SPACE BEGINS WITH A POSSIBILITY.</p>
    <div className="create-stage">
      <span className="create-side create-left">YOUR VISION<br/>YOUR STORY<br/>YOUR SPACE</span>
      <div className="create-model" aria-hidden="true">{<CreateDoorway reducedMotion={reduced} active={visible}/>}</div>
      <span className="create-side create-right">DESIGNED<br/>WITH<br/>PURPOSE</span>
    </div>
    <div className="create-message"><span>SPACES WITH A SOUL.</span><h3>Let's create a space<br/>that feels like you.</h3><p>From the first conversation to the final detail, we bring your vision to life through thoughtful architecture and interiors.</p>
      <a className="create-cta" href={onboardingUrl || whatsapp} target="_blank" rel="noopener noreferrer">START YOUR PROJECT <ArrowUpRight size={17}/></a>
      <div className="create-links"><a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={13}/></a><a href="mailto:info.zoecasa@gmail.com">Email <ArrowUpRight size={13}/></a></div>
    </div>
  </section>
}
