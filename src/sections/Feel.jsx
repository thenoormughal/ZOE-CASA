import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import '../styles/feel.css'

const chapters = [
 ['The Arrival','Every space begins with a feeling.'],
 ['The Atmosphere','Where light meets life.'],
 ['The Details','Beauty lies in the unnoticed.'],
 ['The Architecture','Thoughtfully designed. Meaningfully composed.'],
 ['The Emotion','More than a space. A sense of belonging.'],
 ['The Final Reveal','Spaces with a Soul.'],
]
const number = i => String(i+1).padStart(2,'0')
export default function Feel(){
 const [active,setActive] = useState(0)
 const move = step => setActive(i => (i+step+6)%6)
 return <section id="feel" className="feel-section">
  <div className="feel-meta"><span>03 / THE EXPERIENCE</span><span>ZOE CASA</span></div>
  <h2 className="feel-title">Feel.</h2>
  <p className="feel-tagline">SOME SPACES ARE SEEN. OTHERS ARE FELT.</p>
  <div className="feel-panels" aria-label="Architectural experiences">
   {chapters.map(([title,description],i)=><button type="button" key={title} className={`feel-panel ${active===i?'is-active':''}`} aria-expanded={active===i} aria-label={title} onPointerEnter={e=>{if(e.pointerType==='mouse')setActive(i)}} onFocus={()=>setActive(i)} onClick={()=>setActive(i)}>
    <div className="feel-photo"><img src={`${import.meta.env.BASE_URL}assets/feel/${i+1}.webp`} alt={title+' — conceptual interior visualization'} loading="lazy" decoding="async" /></div>
    <div className="feel-panel-caption"><span className="feel-number">{number(i)}</span><div className="feel-copy" aria-hidden={active!==i}><h3>{title}</h3><p>{description}</p></div></div>
   </button>)}
  </div>
  <div className="feel-controls"><span>{number(active)} / 06</span><div className="feel-indicators">{chapters.map(([title],i)=><button key={title} type="button" aria-label={title} aria-pressed={active===i} onClick={()=>setActive(i)} />)}</div><div className="feel-arrows"><button type="button" aria-label="Previous chapter" onClick={()=>move(-1)}><ArrowLeft size={20}/></button><button type="button" aria-label="Next chapter" onClick={()=>move(1)}><ArrowRight size={20}/></button></div></div>
  <div className="feel-bottom"><span>DESIGNED TO BE FELT.</span><span>SPACES WITH A SOUL.</span></div>
  <p className="feel-credit">Conceptual interior visualizations</p>
 </section>
}
